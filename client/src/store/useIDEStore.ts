import { create } from 'zustand';
import type { Theme } from '@/lib/themes';
import { themes, getStoredTheme, applyTheme } from '@/lib/themes';
import type { ConsciousnessLayer } from '@/lib/consciousness';
import { defaultConsciousnessLayer } from '@/lib/consciousness';

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
  path: string;
}

export interface ConsoleLog {
  id: string;
  type: 'log' | 'warn' | 'error';
  message: string;
  timestamp: number;
}

export type ProjectType = 'react' | 'html';

export type AgentDirection = 'A' | 'B' | 'C';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  consciousnessLayer?: ConsciousnessLayer;
}

export interface DirectionProposal {
  description: string;
  reasoning: string;
  fileChanges: Record<string, string>; // path -> new content
}

export interface AgentProposal {
  userRequest: string;
  directions: {
    A: DirectionProposal;
    B: DirectionProposal;
    C: DirectionProposal;
  };
}

interface IDEState {
  files: FileNode[];
  activeFilePath: string | null;
  theme: 'light' | 'dark';
  currentTheme: Theme;
  consoleLogs: ConsoleLog[];
  isPreviewRunning: boolean;
  consoleExpanded: boolean;
  projectType: ProjectType;
  
  // AI Agent Chat State
  chatMessages: ChatMessage[];
  chatOpen: boolean;
  activeProposal: AgentProposal | null;
  isAgentThinking: boolean;
  activeConsciousnessLayer: ConsciousnessLayer;
  
  setFiles: (files: FileNode[]) => void;
  setActiveFile: (path: string | null) => void;
  updateFileContent: (path: string, content: string) => void;
  createFile: (parentPath: string, name: string, type: 'file' | 'folder') => void;
  deleteFile: (path: string) => void;
  renameFile: (path: string, newName: string) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  addConsoleLog: (log: Omit<ConsoleLog, 'id' | 'timestamp'>) => void;
  clearConsoleLogs: () => void;
  setPreviewRunning: (running: boolean) => void;
  toggleConsole: () => void;
  setProjectType: (type: ProjectType) => void;
  saveToStorage: () => void;
  loadFromStorage: () => void;
  
  // AI Agent Actions
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  toggleChat: () => void;
  setActiveProposal: (proposal: AgentProposal | null) => void;
  setAgentThinking: (thinking: boolean) => void;
  applyDirectionChanges: (direction: AgentDirection) => void;
  clearChat: () => void;
  setConsciousnessLayer: (layer: ConsciousnessLayer) => void;
}

const REACT_DEFAULT_FILES: FileNode[] = [
  {
    id: 'src',
    name: 'src',
    type: 'folder',
    path: 'src',
    children: [
      {
        id: 'src/App.jsx',
        name: 'App.jsx',
        type: 'file',
        path: 'src/App.jsx',
        content: `function App() {
  return (
    <div className="app">
      <h1>Hello LiveReact Studio!</h1>
      <p>Edit this file to see live updates.</p>
      <button onClick={() => console.log('Button clicked!')}>
        Click Me
      </button>
    </div>
  );
}`,
      },
      {
        id: 'src/main.jsx',
        name: 'main.jsx',
        type: 'file',
        path: 'src/main.jsx',
        content: `const root = createRoot(document.getElementById('root'));
root.render(<App />);`,
      },
      {
        id: 'src/style.css',
        name: 'style.css',
        type: 'file',
        path: 'src/style.css',
        content: `.app {
  font-family: system-ui, sans-serif;
  padding: 2rem;
  text-align: center;
}

h1 {
  color: #06b6d4;
  margin-bottom: 1rem;
}

button {
  background: #06b6d4;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 1rem;
}

button:hover {
  background: #0891b2;
}`,
      },
    ],
  },
];

const HTML_DEFAULT_FILES: FileNode[] = [
  {
    id: 'index.html',
    name: 'index.html',
    type: 'file',
    path: 'index.html',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Static Website</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h1>Welcome to StaticWeb Studio!</h1>
    <p>Edit this HTML to see live updates.</p>
    <button onclick="handleClick()">Click Me</button>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
  },
  {
    id: 'style.css',
    name: 'style.css',
    type: 'file',
    path: 'style.css',
    content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  background: white;
  padding: 3rem;
  border-radius: 1rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  text-align: center;
  max-width: 500px;
}

h1 {
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 2rem;
}

p {
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
}

button {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

button:hover {
  background: #764ba2;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}`,
  },
  {
    id: 'script.js',
    name: 'script.js',
    type: 'file',
    path: 'script.js',
    content: `function handleClick() {
  console.log('Button clicked!');
  alert('Hello from StaticWeb Studio!');
}

console.log('Static website loaded successfully!');`,
  },
];

const getDefaultFiles = (projectType: ProjectType): FileNode[] => {
  return projectType === 'react' ? REACT_DEFAULT_FILES : HTML_DEFAULT_FILES;
};

const findFileByPath = (files: FileNode[], path: string): FileNode | null => {
  for (const file of files) {
    if (file.path === path) return file;
    if (file.children) {
      const found = findFileByPath(file.children, path);
      if (found) return found;
    }
  }
  return null;
};

const updateFileInTree = (files: FileNode[], path: string, updater: (file: FileNode) => FileNode): FileNode[] => {
  return files.map(file => {
    if (file.path === path) {
      return updater(file);
    }
    if (file.children) {
      return { ...file, children: updateFileInTree(file.children, path, updater) };
    }
    return file;
  });
};

const deleteFileInTree = (files: FileNode[], path: string): FileNode[] => {
  return files.filter(file => {
    if (file.path === path) return false;
    if (file.children) {
      file.children = deleteFileInTree(file.children, path);
    }
    return true;
  });
};

export const useIDEStore = create<IDEState>((set, get) => ({
  files: REACT_DEFAULT_FILES,
  activeFilePath: 'src/App.jsx',
  theme: 'dark',
  currentTheme: getStoredTheme(),
  consoleLogs: [],
  isPreviewRunning: true,
  consoleExpanded: true,
  projectType: 'react',
  
  // AI Agent Chat State
  chatMessages: [],
  chatOpen: false,
  activeProposal: null,
  isAgentThinking: false,
  activeConsciousnessLayer: localStorage.getItem('livereact-consciousness-layer') as ConsciousnessLayer || defaultConsciousnessLayer,
  
  setFiles: (files) => set({ files }),
  
  setActiveFile: (path) => set({ activeFilePath: path }),
  
  updateFileContent: (path, content) => {
    set(state => ({
      files: updateFileInTree(state.files, path, file => ({ ...file, content }))
    }));
  },
  
  createFile: (parentPath, name, type) => {
    if (!name || name.trim() === '') {
      console.error('File name cannot be empty');
      return;
    }
    
    const newPath = parentPath ? `${parentPath}/${name}` : name;
    
    const state = get();
    const existingFile = findFileByPath(state.files, newPath);
    if (existingFile) {
      console.error(`File or folder already exists at path: ${newPath}`);
      return;
    }
    
    const newFile: FileNode = {
      id: newPath,
      name,
      type,
      path: newPath,
      content: type === 'file' ? '' : undefined,
      children: type === 'folder' ? [] : undefined,
    };
    
    if (!parentPath) {
      set(state => ({ files: [...state.files, newFile] }));
    } else {
      set(state => ({
        files: updateFileInTree(state.files, parentPath, parent => ({
          ...parent,
          children: [...(parent.children || []), newFile],
        }))
      }));
    }
  },
  
  deleteFile: (path) => {
    set(state => ({
      files: deleteFileInTree(state.files, path),
      activeFilePath: state.activeFilePath === path ? null : state.activeFilePath,
    }));
  },
  
  renameFile: (path, newName) => {
    const parts = path.split('/');
    parts[parts.length - 1] = newName;
    const newPath = parts.join('/');
    
    set(state => ({
      files: updateFileInTree(state.files, path, file => ({
        ...file,
        name: newName,
        path: newPath,
        id: newPath,
      })),
      activeFilePath: state.activeFilePath === path ? newPath : state.activeFilePath,
    }));
  },
  
  toggleTheme: () => {
    set(state => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
      return { theme: newTheme };
    });
  },
  
  setTheme: (theme) => {
    applyTheme(theme);
    set({ currentTheme: theme });
  },
  
  addConsoleLog: (log) => {
    set(state => ({
      consoleLogs: [
        ...state.consoleLogs,
        { ...log, id: Math.random().toString(36), timestamp: Date.now() }
      ]
    }));
  },
  
  clearConsoleLogs: () => set({ consoleLogs: [] }),
  
  setPreviewRunning: (running) => set({ isPreviewRunning: running }),
  
  toggleConsole: () => set(state => ({ consoleExpanded: !state.consoleExpanded })),
  
  setProjectType: (type) => {
    const defaultFiles = getDefaultFiles(type);
    const defaultActive = type === 'react' ? 'src/App.jsx' : 'index.html';
    
    set({ 
      projectType: type,
      files: defaultFiles,
      activeFilePath: defaultActive,
      consoleLogs: [],
      isPreviewRunning: true,
    });
  },
  
  saveToStorage: () => {
    const state = get();
    localStorage.setItem('livereact-studio-files', JSON.stringify(state.files));
    localStorage.setItem('livereact-studio-active', state.activeFilePath || '');
    localStorage.setItem('livereact-studio-project-type', state.projectType);
  },
  
  loadFromStorage: () => {
    const savedFiles = localStorage.getItem('livereact-studio-files');
    const savedActive = localStorage.getItem('livereact-studio-active');
    const savedProjectType = localStorage.getItem('livereact-studio-project-type') as ProjectType | null;
    
    if (savedFiles) {
      try {
        const files = JSON.parse(savedFiles);
        set({ 
          files, 
          activeFilePath: savedActive || null,
          projectType: savedProjectType || 'react',
        });
      } catch (e) {
        console.error('Failed to load from storage', e);
      }
    }
  },
  
  // AI Agent Chat Actions
  addChatMessage: (message) => {
    set(state => ({
      chatMessages: [
        ...state.chatMessages,
        { ...message, id: Math.random().toString(36), timestamp: Date.now() }
      ]
    }));
  },
  
  toggleChat: () => set(state => ({ chatOpen: !state.chatOpen })),
  
  setActiveProposal: (proposal) => set({ activeProposal: proposal }),
  
  setAgentThinking: (thinking) => set({ isAgentThinking: thinking }),
  
  applyDirectionChanges: (direction) => {
    const state = get();
    if (!state.activeProposal) return;
    
    const selectedDirection = state.activeProposal.directions[direction];
    
    // Apply file changes
    Object.entries(selectedDirection.fileChanges).forEach(([path, content]) => {
      const existingFile = findFileByPath(state.files, path);
      
      if (existingFile) {
        // Update existing file
        state.updateFileContent(path, content);
      } else {
        // Create new file
        const parts = path.split('/');
        const fileName = parts.pop()!;
        const parentPath = parts.join('/');
        state.createFile(parentPath, fileName, 'file');
        state.updateFileContent(path, content);
      }
    });
    
    // Add confirmation message
    state.addChatMessage({
      role: 'assistant',
      content: `✅ Applied Direction ${direction} changes successfully! Your files have been updated.`,
    });
    
    // Clear the active proposal
    set({ activeProposal: null });
    
    // Save to storage
    state.saveToStorage();
  },
  
  clearChat: () => set({ chatMessages: [], activeProposal: null }),
  
  setConsciousnessLayer: (layer) => {
    localStorage.setItem('livereact-consciousness-layer', layer);
    set({ activeConsciousnessLayer: layer });
  },
}));