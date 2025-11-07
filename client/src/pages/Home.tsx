import { useEffect } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import Toolbar from '@/components/Toolbar';
import FileExplorer from '@/components/FileExplorer';
import CodeEditor from '@/components/CodeEditor';
import PreviewPane from '@/components/PreviewPane';
import ConsolePanel from '@/components/ConsolePanel';
import { AgentChatPanel } from '@/components/AgentChatPanel';
import { useIDEStore } from '@/store/useIDEStore';

export default function Home() {
  const { loadFromStorage, theme } = useIDEStore();

  useEffect(() => {
    loadFromStorage();
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  return (
    <div className="h-screen w-full flex flex-col bg-background overflow-hidden">
      <Toolbar />
      
      <div className="flex-1 overflow-hidden">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={20} minSize={15} maxSize={30}>
            <FileExplorer />
          </Panel>
          
          <PanelResizeHandle className="w-1 bg-border hover-elevate transition-colors" />
          
          <Panel defaultSize={50} minSize={30}>
            <PanelGroup direction="vertical">
              <Panel defaultSize={70} minSize={30}>
                <CodeEditor />
              </Panel>
              
              <PanelResizeHandle className="h-1 bg-border hover-elevate transition-colors" />
              
              <Panel defaultSize={30} minSize={10} maxSize={50}>
                <ConsolePanel />
              </Panel>
            </PanelGroup>
          </Panel>
          
          <PanelResizeHandle className="w-1 bg-border hover-elevate transition-colors" />
          
          <Panel defaultSize={30} minSize={20} maxSize={50}>
            <PreviewPane />
          </Panel>
        </PanelGroup>
      </div>
      
      {/* AI Agent Chat Panel */}
      <AgentChatPanel />
    </div>
  );
}