import { useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { useIDEStore } from '@/store/useIDEStore';

export default function CodeEditor() {
  const { files, activeFilePath, theme, updateFileContent } = useIDEStore();
  const editorRef = useRef<any>(null);

  const activeFile = activeFilePath
    ? files.flatMap(f => f.children || [f]).find(f => f.path === activeFilePath)
    : null;

  const getLanguage = (filename: string) => {
    if (filename.endsWith('.jsx') || filename.endsWith('.js')) return 'javascript';
    if (filename.endsWith('.tsx') || filename.endsWith('.ts')) return 'typescript';
    if (filename.endsWith('.css')) return 'css';
    if (filename.endsWith('.json')) return 'json';
    if (filename.endsWith('.html')) return 'html';
    return 'plaintext';
  };

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
    editor.updateOptions({
      wordWrap: 'on',
      minimap: { enabled: false },
      fontSize: 14,
      lineNumbers: 'on',
      scrollBeyondLastLine: false,
      automaticLayout: true,
    });
  };

  const handleChange = (value: string | undefined) => {
    if (activeFilePath && value !== undefined) {
      updateFileContent(activeFilePath, value);
    }
  };

  if (!activeFile) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Select a file to edit</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-background" data-testid="code-editor">
      <div className="h-10 px-4 flex items-center border-b border-border">
        <span className="text-sm text-foreground">{activeFile.name}</span>
      </div>
      <div className="h-[calc(100%-2.5rem)]">
        <Editor
          height="100%"
          language={getLanguage(activeFile.name)}
          value={activeFile.content || ''}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          onChange={handleChange}
          onMount={handleEditorDidMount}
          options={{
            wordWrap: 'on',
            minimap: { enabled: false },
            fontSize: 14,
          }}
        />
      </div>
    </div>
  );
}