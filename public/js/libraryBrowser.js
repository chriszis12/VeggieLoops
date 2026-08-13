// Library Browser Tree View

class LibraryBrowser {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  render() {
    if (!this.container) return;

    const treeData = [
      { name: "DOVF [v5.5]", isFolder: true },
      { name: "DOV [v3]", isFolder: true },
      { name: "DOVE-2026-05-13", isFolder: true },
      { name: "DOVEIM6-41823", isFolder: true },
      { name: "f", isFolder: false },
      { name: "FL STUDIO_ROD ED WIN", isFolder: true },
      { name: "Fresh_AD_v1.0.3", isFolder: true },
      { name: "fswisb", isFolder: false },
      { 
        name: "GCALBUM", 
        isFolder: true, 
        children: [
          { name: "breathe", isFolder: false },
          { name: "n01", isFolder: false }
        ] 
      },
      { name: "gu", isFolder: false },
      {
        name: "IOLD MY_QUOR@107",
        isFolder: true,
        children: [
          { name: "Bounces", isFolder: true },
          { name: "HOLD My_uor 4.03", isFolder: false },
          { name: "HOLD My_d_20 (9)", isFolder: false },
          { name: "BREAK 1_01", isFolder: false },
          { name: "BRTH_01", isFolder: false },
          { name: "HORNI_01", isFolder: false },
          { name: "KICK 11.01", isFolder: false },
          { name: "KW Stem 1071_01", isFolder: false },
          { name: "SPACE_SHIP_01", isFolder: false },
          { name: "STATIC_01", isFolder: false },
          { name: "SYNTH PUMP_01", isFolder: false },
          { name: "WHOOP_201_01", isFolder: false },
          { name: "WHOOP_2_07", isFolder: false }
        ]
      },
      {
        name: "iTunes 1",
        isFolder: true,
        children: [
          { name: "Album Artwork", isFolder: true },
          { name: "iTunes Media", isFolder: true }
        ]
      }
    ];

    this.container.innerHTML = '';
    this.buildTree(treeData, this.container);
  }

  buildTree(nodes, parentEl) {
    nodes.forEach(node => {
      const item = document.createElement('div');
      item.className = `tree-item ${node.isFolder ? 'folder' : 'file'}`;
      
      const icon = document.createElement('i');
      icon.className = node.isFolder ? 'fas fa-folder' : 'fas fa-file-audio';
      item.appendChild(icon);

      const label = document.createElement('span');
      label.textContent = node.name;
      item.appendChild(label);

      parentEl.appendChild(item);

      if (node.isFolder && node.children) {
        const childContainer = document.createElement('div');
        childContainer.className = 'tree-children';
        this.buildTree(node.children, childContainer);
        parentEl.appendChild(childContainer);

        item.addEventListener('click', (e) => {
          e.stopPropagation();
          childContainer.classList.toggle('open');
          icon.className = childContainer.classList.contains('open') ? 'fas fa-folder-open' : 'fas fa-folder';
        });
      } else if (!node.isFolder) {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          // Preview audio sample click
          window.audioEngine.playSound('kick');
        });
      }
    });
  }
}

window.LibraryBrowser = LibraryBrowser;
