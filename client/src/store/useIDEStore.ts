import { create } from 'zustand';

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

interface IDEState {
  files: FileNode[];
  activeFilePath: string | null;
  theme: 'light' | 'dark';
  consoleLogs: ConsoleLog[];
  isPreviewRunning: boolean;
  consoleExpanded: boolean;
  
  setFiles: (files: FileNode[]) => void;
  setActiveFile: (path: string | null) => void;
  updateFileContent: (path: string, content: string) => void;
  createFile: (parentPath: string, name: string, type: 'file' | 'folder') => void;
  deleteFile: (path: string) => void;
  renameFile: (path: string, newName: string) => void;
  toggleTheme: () => void;
  addConsoleLog: (log: Omit<ConsoleLog, 'id' | 'timestamp'>) => void;
  clearConsoleLogs: () => void;
  setPreviewRunning: (running: boolean) => void;
  toggleConsole: () => void;
  saveToStorage: () => void;
  loadFromStorage: () => void;
}

const DEFAULT_FILES: FileNode[] = [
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
  files: DEFAULT_FILES,
  activeFilePath: 'src/App.jsx',
  theme: 'dark',
  consoleLogs: [],
  isPreviewRunning: true,
  consoleExpanded: true,
  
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
  
  saveToStorage: () => {
    const state = get();
    localStorage.setItem('livereact-studio-files', JSON.stringify(state.files));
    localStorage.setItem('livereact-studio-active', state.activeFilePath || '');
  },
  
  loadFromStorage: () => {
    const savedFiles = localStorage.getItem('livereact-studio-files');
    const savedActive = localStorage.getItem('livereact-studio-active');
    
    if (savedFiles) {
      try {
        const files = JSON.parse(savedFiles);
        set({ files, activeFilePath: savedActive || null });
      } catch (e) {
        console.error('Failed to load from storage', e);
      }
    }
  },
}));