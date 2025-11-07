import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { useIDEStore, type FileNode } from '@/store/useIDEStore';

export async function exportProjectAsZip() {
  const { files, projectType } = useIDEStore.getState();
  const zip = new JSZip();
  
  const addFilesToZip = (nodes: FileNode[], folder: JSZip) => {
    nodes.forEach(node => {
      if (node.type === 'file' && node.content !== undefined) {
        folder.file(node.name, node.content);
      } else if (node.type === 'folder' && node.children) {
        const subFolder = folder.folder(node.name);
        if (subFolder) {
          addFilesToZip(node.children, subFolder);
        }
      }
    });
  };
  
  addFilesToZip(files, zip);
  
  if (projectType === 'react') {
    const packageJson = {
      name: 'livereact-studio-project',
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview'
      },
      dependencies: {
        react: '^18.2.0',
        'react-dom': '^18.2.0'
      },
      devDependencies: {
        '@vitejs/plugin-react': '^4.0.0',
        vite: '^4.3.0'
      }
    };
    
    zip.file('package.json', JSON.stringify(packageJson, null, 2));
    
    const indexHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>LiveReact Studio Project</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;
    
    zip.file('index.html', indexHtml);
    
    const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`;
    
    zip.file('vite.config.js', viteConfig);
    
    const readme = `# LiveReact Studio Project

This project was exported from LiveReact Studio.

## Getting Started

1. Install dependencies:
\`\`\`
npm install
\`\`\`

2. Run the development server:
\`\`\`
npm run dev
\`\`\`

3. Build for production:
\`\`\`
npm run build
\`\`\`
`;
    
    zip.file('README.md', readme);
    
  } else {
    const readme = `# StaticWeb Studio Project

This static website was exported from StaticWeb Studio.

## Getting Started

Simply open \`index.html\` in your web browser to view the website.

## Deployment

You can deploy this website to:
- **GitHub Pages**: Push to a repository and enable Pages in settings
- **Netlify**: Drag and drop the folder to Netlify
- **Vercel**: Import the folder as a new project
- **Any static hosting**: Upload all files to your hosting provider

No build step required - this is a pure HTML/CSS/JavaScript website!
`;
    
    zip.file('README.md', readme);
  }
  
  const filename = projectType === 'react' 
    ? 'livereact-studio-project.zip' 
    : 'staticweb-studio-project.zip';
  
  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, filename);
}