# Veggie Loops (VL Studio) - Web-based DAW

![Veggie Loops Logo](public/assets/logo.png)

**Veggie Loops (VL Studio)** is an interactive, browser-based Digital Audio Workstation (DAW) designed to mirror FL Studio. Built with JavaScript Web Audio API, Express, Node.js, and Google Drive API integration, it allows beatmakers and music producers to craft beats right in their web browser!

---

## 🌟 Key Features

1. **1:1 UI Design Inspired by FL Studio (VL Studio)**
   - **Top Transport Bar**: Play/Pause/Stop/Record controls, tempo (BPM) input, digital position counter `0:00:00`, pattern/song mode toggles, and real-time CPU/memory meters.
   - **Library Sidebar**: Full file browser tree view matching Image 0 (`DOVF [v5.5]`, `DOV [v3]`, `GCALBUM`, `IOLD MY_QUOR@107`, etc.) with instant audio sample preview.
   - **Pattern Grid (Channel Rack)**: 16-step sequencer with grouped step color blocks (4x4 FL style), channel mute/solo, and custom sample triggers.
   - **Studio Console (Mixer)**: Multi-channel mixer with master strip, gain faders, real-time VU peak level meters, and dedicated FX Rack.
   - **Effects Rack & Dynamic EQ**: Parametric EQ canvas visualizer, Maximus Compressor, Dynamic Reverb 2, Harmonic Enhancer, and Soft Clipper.
   - **Arrangement View (Playlist)**: Timeline tracks with audio waveforms (`Don't Blame Me`, `Carl Hultgre liis`, `WHOOP IL_01`) and pattern clips (`3 3 3`).

2. **Google Drive & IP-Based Session Save (.vlp)**
   - Automatically tracks client IP address and assigns a persistent session cookie.
   - Automatically saves and backs up project files (`.vlp`) directly into the user's Google Drive folder or local storage.

3. **FL Studio File Compatibility (.flp & .fst Parser)**
   - Native binary parser for FL Studio project files (`.flp`) and plugin preset files (`.fst`), allowing you to open and import FL Studio projects in the browser.

---

## 🚀 How to Run Locally

1. **Clone or Extract the Repository**:
   ```bash
   cd veggie-loops
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional for Google Drive Sync)**:
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   GOOGLE_REDIRECT_URI=http://localhost:3000/api/drive/callback
   ```

4. **Start the Web Application**:
   ```bash
   npm start
   ```
   Open your browser and navigate to `http://localhost:3000`.

---

## ☁️ How to Deploy to Render.com

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Veggie Loops VL Studio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/veggie-loops.git
   git push -u origin main
   ```

2. **Deploy on Render**:
   - Go to [Render Dashboard](https://dashboard.render.com/).
   - Click **New +** -> **Web Service**.
   - Connect your GitHub repository (`veggie-loops`).
   - Select **Node** as the environment.
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Under **Environment Variables**, add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` if using Google Drive integration.
   - Click **Create Web Service**.

---

## 📄 License
MIT License - Created for Veggie Loops (VL Studio). Enjoy making beats!
