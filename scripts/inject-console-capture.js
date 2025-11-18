const fs = require('fs');
const path = require('path');

function injectConsoleCapture() {
  const outDir = path.join(process.cwd(), '.next', 'server', 'app');
  const scriptTag = '<script src="/dashboard-console-capture.js"></script></head>';
  
  function processDirectory(dir) {
    if (!fs.existsSync(dir)) return;
    
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        processDirectory(filePath);
      } else if (file.endsWith('.html')) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        if (!content.includes('dashboard-console-capture.js') && content.includes('</head>')) {
          content = content.replace('</head>', scriptTag);
          fs.writeFileSync(filePath, content, 'utf8');
          console.log(`✓ Injected console capture into ${filePath}`);
        }
      }
    });
  }
  
  processDirectory(outDir);
  console.log('Console capture injection complete');
}

injectConsoleCapture();