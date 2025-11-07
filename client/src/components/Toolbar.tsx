import { Play, Square, Save, Download, Moon, Sun, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIDEStore } from '@/store/useIDEStore';
import { exportProjectAsZip } from '@/lib/zipExport';
import ProjectTypeSelector from './ProjectTypeSelector';

export default function Toolbar() {
  const { theme, isPreviewRunning, projectType, chatOpen, toggleTheme, setPreviewRunning, saveToStorage, toggleChat } = useIDEStore();

  const handleRun = () => {
    setPreviewRunning(true);
    console.log('Preview started');
  };

  const handleStop = () => {
    setPreviewRunning(false);
    console.log('Preview stopped');
  };

  const handleSave = () => {
    saveToStorage();
    console.log('Project saved to localStorage');
  };

  const handleDownload = () => {
    exportProjectAsZip();
    console.log('Downloading project as ZIP');
  };

  return (
    <div 
      className="h-12 bg-background border-b border-border px-4 flex items-center justify-between"
      data-testid="toolbar"
    >
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-primary">
          {projectType === 'react' ? 'LiveReact Studio' : 'StaticWeb Studio'}
        </h1>
        <div className="w-px h-6 bg-border" />
        <ProjectTypeSelector />
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant={isPreviewRunning ? 'secondary' : 'default'}
          onClick={handleRun}
          disabled={isPreviewRunning}
          data-testid="button-run"
        >
          <Play className="w-4 h-4 mr-1" />
          Run
        </Button>
        
        <Button
          size="sm"
          variant="secondary"
          onClick={handleStop}
          disabled={!isPreviewRunning}
          data-testid="button-stop"
        >
          <Square className="w-4 h-4 mr-1" />
          Stop
        </Button>
        
        <div className="w-px h-6 bg-border mx-1" />
        
        <Button
          size="sm"
          variant="secondary"
          onClick={handleSave}
          data-testid="button-save"
        >
          <Save className="w-4 h-4 mr-1" />
          Save
        </Button>
        
        <Button
          size="sm"
          variant="secondary"
          onClick={handleDownload}
          data-testid="button-download"
        >
          <Download className="w-4 h-4 mr-1" />
          Download ZIP
        </Button>
        
        <div className="w-px h-6 bg-border mx-1" />
        
        <Button
          size="icon"
          variant={chatOpen ? 'default' : 'ghost'}
          onClick={toggleChat}
          data-testid="button-toggle-agent-chat"
          title="AI Agent Assistant"
        >
          <Bot className="w-4 h-4" />
        </Button>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}