const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { google } = require('googleapis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Setup Storage directory for local project backups
const STORAGE_DIR = path.join(__dirname, 'user_projects');
if (!fs.existsSync(STORAGE_DIR)) {
  fs.mkdirSync(STORAGE_DIR, { recursive: true });
}

// Multer storage configuration for uploaded files (.flp, .fst, .vlp, .wav)
const upload = multer({ dest: path.join(__dirname, 'uploads') });

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Middleware: Track User IP and assign persistent session cookie
app.use((req, res, next) => {
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  const cleanIp = clientIp.split(',')[0].trim().replace(/[^a-zA-Z0-9]/g, '_');
  
  let sessionId = req.cookies.vl_session_id;
  if (!sessionId) {
    sessionId = `user_${cleanIp}_${Date.now()}`;
    res.cookie('vl_session_id', sessionId, { maxAge: 365 * 24 * 60 * 60 * 1000, httpOnly: false });
  }
  req.userIp = cleanIp;
  req.sessionId = sessionId;
  next();
});

// Google Drive OAuth Helper Setup
function getOAuth2Client() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/api/drive/callback';
  if (!clientId || !clientSecret) return null;
  return new google.auth.OAuth2(clientId, clientSecret, redirectUri);
}

// API Routes

// Get current session info & IP
app.get('/api/session', (req, res) => {
  res.json({
    sessionId: req.sessionId,
    userIp: req.userIp,
    driveConnected: !!req.cookies.google_drive_tokens
  });
});

// Save Project File (.vlp)
app.post('/api/projects/save', async (req, res) => {
  try {
    const { projectName, projectData } = req.body;
    const name = (projectName || 'Untitled_Beat').replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `${req.userIp}_${name}.vlp`;
    const filePath = path.join(STORAGE_DIR, filename);

    // Save locally on server
    fs.writeFileSync(filePath, JSON.stringify(projectData, null, 2));

    let driveResult = null;
    // Save to Google Drive if OAuth token cookie exists
    if (req.cookies.google_drive_tokens) {
      const oauth2Client = getOAuth2Client();
      if (oauth2Client) {
        oauth2Client.setCredentials(JSON.parse(req.cookies.google_drive_tokens));
        const drive = google.drive({ version: 'v3', auth: oauth2Client });
        
        const fileMetadata = {
          name: `${name}.vlp`,
          description: `Veggie Loops Studio Project for IP: ${req.userIp}`
        };
        const media = {
          mimeType: 'application/json',
          body: JSON.stringify(projectData)
        };
        
        const driveFile = await drive.files.create({
          resource: fileMetadata,
          media: media,
          fields: 'id'
        });
        driveResult = driveFile.data.id;
      }
    }

    res.json({
      success: true,
      message: 'Project saved successfully',
      filename,
      driveFileId: driveResult
    });
  } catch (err) {
    console.error('Save error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Load Project Files
app.get('/api/projects/list', (req, res) => {
  try {
    const files = fs.readdirSync(STORAGE_DIR).filter(f => f.startsWith(req.userIp));
    const projects = files.map(f => ({
      filename: f,
      name: f.replace(`${req.userIp}_`, '').replace('.vlp', ''),
      updatedAt: fs.statSync(path.join(STORAGE_DIR, f)).mtime
    }));
    res.json({ success: true, projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/projects/load/:filename', (req, res) => {
  try {
    const filePath = path.join(STORAGE_DIR, req.params.filename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    const content = fs.readFileSync(filePath, 'utf8');
    res.json({ success: true, projectData: JSON.parse(content) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Google Drive Authentication Routes
app.get('/api/drive/auth', (req, res) => {
  const oauth2Client = getOAuth2Client();
  if (!oauth2Client) {
    return res.status(400).json({ error: 'Google Drive credentials not configured on server (.env).' });
  }
  const url = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/drive.file']
  });
  res.redirect(url);
});

app.get('/api/drive/callback', async (req, res) => {
  const { code } = req.query;
  const oauth2Client = getOAuth2Client();
  if (!oauth2Client) return res.redirect('/');
  
  try {
    const { tokens } = await oauth2Client.getToken(code);
    res.cookie('google_drive_tokens', JSON.stringify(tokens), { maxAge: 30 * 24 * 60 * 60 * 1000 });
    res.redirect('/?drive=connected');
  } catch (err) {
    console.error('Drive auth error:', err);
    res.redirect('/?drive=error');
  }
});

// Fallback to SPA index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Veggie Loops (VL Studio) running on port ${PORT}`);
});
