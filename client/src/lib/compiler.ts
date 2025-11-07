import { transform } from '@babel/standalone';
import type { FileNode, ProjectType } from '@/store/useIDEStore';

export async function compileStaticHTML(files: FileNode[]): Promise<string> {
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
  
  let htmlContent = fileMap.get('index.html') || '';
  const cssFiles: string[] = [];
  const jsFiles: string[] = [];
  
  fileMap.forEach((content, path) => {
    if (path.endsWith('.css') && path !== 'index.html') {
      cssFiles.push(content);
    } else if (path.endsWith('.js') && path !== 'index.html') {
      jsFiles.push(content);
    }
  });
  
  if (!htmlContent) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
</head>
<body>
  <div style="padding: 20px; color: red;">
    Error: No index.html file found. Please create an index.html file in your project.
  </div>
</body>
</html>`;
  }
  
  const allCss = cssFiles.join('\n');
  const allJs = jsFiles.join('\n\n');
  
  let finalHtml = htmlContent;
  
  if (finalHtml.includes('<link rel="stylesheet" href="style.css">')) {
    finalHtml = finalHtml.replace(
      '<link rel="stylesheet" href="style.css">',
      `<style>${allCss}</style>`
    );
  } else if (allCss && finalHtml.includes('</head>')) {
    finalHtml = finalHtml.replace('</head>', `<style>${allCss}</style>\n</head>`);
  }
  
  if (finalHtml.includes('<script src="script.js"></script>')) {
    finalHtml = finalHtml.replace(
      '<script src="script.js"></script>',
      `<script>${allJs}</script>`
    );
  } else if (allJs && finalHtml.includes('</body>')) {
    finalHtml = finalHtml.replace('</body>', `<script>${allJs}</script>\n</body>`);
  }
  
  return finalHtml;
}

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
  
  const compiledModules: string[] = [];
  const cssFiles: string[] = [];
  
  fileMap.forEach((content, path) => {
    if (path.endsWith('.css')) {
      cssFiles.push(content);
      return;
    }
    
    if (path.endsWith('.jsx') || path.endsWith('.js')) {
      const processedContent = content
        .replace(/^import\s+.*?from\s+['"]react['"];?\s*/gm, '')
        .replace(/^import\s+.*?from\s+['"]react-dom.*?['"];?\s*/gm, '')
        .replace(/^import\s+.*?from\s+['"]\.\/(.*?)['"];?\s*/gm, '')
        .replace(/^import\s+.*?from\s+['"]\.\/.*?\.css['"];?\s*/gm, '')
        .replace(/^export\s+default\s+/gm, '')
        .replace(/^export\s+(function|const|class)\s+/gm, '$1 ');
      
      try {
        const result = transform(processedContent, {
          presets: ['react'],
          filename: path,
        });
        if (result.code) {
          compiledModules.push(`// ${path}\n${result.code}`);
        }
      } catch (error: any) {
        console.error(`Failed to compile ${path}:`, error);
        compiledModules.push(`console.error('Compilation error in ${path}: ' + ${JSON.stringify(error?.message || String(error))});`);
      }
    }
  });
  
  const allCss = cssFiles.join('\n');
  const allJs = compiledModules.join('\n\n');
  
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>${allCss}</style>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
</head>
<body>
  <div id="root"></div>
  <script>
    window.__cleanupPreview = function() {
      const root = document.getElementById('root');
      if (root) root.innerHTML = '';
    };
    
    (function() {
      try {
        const React = window.React;
        const { createRoot } = window.ReactDOM;
        
        ${allJs}
      } catch (error) {
        console.error('Runtime error:', error);
        document.getElementById('root').innerHTML = '<div style="color: red; padding: 20px;">Error: ' + error.message + '</div>';
      }
    })();
  </script>
</body>
</html>`;
  
  return html;
}

export async function compileProject(files: FileNode[], projectType: ProjectType): Promise<string> {
  if (projectType === 'html') {
    return compileStaticHTML(files);
  } else {
    return compileReactCode(files);
  }
}