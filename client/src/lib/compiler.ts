import { transform } from '@babel/standalone';
import type { FileNode } from '@/store/useIDEStore';

export async function compileReactCode(files: FileNode[]): Promise<string> {
  const fileMap = new Map<string, string>();
  
  const collectFiles = (nodes: FileNode[]) => {
    nodes.forEach(node => {
      if (node.type === 'file' && node.content !== undefined) {
        fileMap.set(node.path, node.content);
      }
      if (node.children) {
        collectFiles(node.children);
      }
    });
  };
  
  collectFiles(files);
  
  const compiledModules = new Map<string, string>();
  
  fileMap.forEach((content, path) => {
    if (path.endsWith('.jsx') || path.endsWith('.js')) {
      try {
        const result = transform(content, {
          presets: ['react'],
          filename: path,
        });
        compiledModules.set(path, result.code || '');
      } catch (error) {
        console.error(`Failed to compile ${path}:`, error);
        compiledModules.set(path, `console.error('Compilation error in ${path}');`);
      }
    } else if (path.endsWith('.css')) {
      compiledModules.set(path, content);
    }
  });
  
  const appCode = compiledModules.get('src/App.jsx') || '';
  const mainCode = compiledModules.get('src/main.jsx') || '';
  const cssCode = fileMap.get('src/style.css') || '';
  
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>${cssCode}</style>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
</head>
<body>
  <div id="root"></div>
  <script type="module">
    const React = window.React;
    const ReactDOM = window.ReactDOM;
    const { createRoot } = ReactDOM;
    
    ${appCode}
    ${mainCode}
  </script>
</body>
</html>`;
  
  return html;
}