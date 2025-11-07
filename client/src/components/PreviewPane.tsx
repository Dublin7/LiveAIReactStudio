import { useEffect, useRef, useState } from 'react';
import { useIDEStore } from '@/store/useIDEStore';
import { compileProject } from '@/lib/compiler';
import { Loader2 } from 'lucide-react';

export default function PreviewPane() {
  const { files, isPreviewRunning, projectType, addConsoleLog } = useIDEStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isPreviewRunning) return;

    let cancelled = false;

    const updatePreview = async () => {
      setIsLoading(true);
      try {
        const compiledCode = await compileProject(files, projectType);
        
        if (cancelled) return;
        
        if (iframeRef.current) {
          const iframeDoc = iframeRef.current.contentDocument;
          if (iframeDoc) {
            iframeDoc.open();
            iframeDoc.write(compiledCode);
            iframeDoc.close();
            
            const iframeWindow = iframeRef.current.contentWindow as any;
            if (iframeWindow && !cancelled) {
              const originalConsole = {
                log: iframeWindow.console.log.bind(iframeWindow.console),
                warn: iframeWindow.console.warn.bind(iframeWindow.console),
                error: iframeWindow.console.error.bind(iframeWindow.console),
              };

              iframeWindow.console.log = (...args: any[]) => {
                originalConsole.log(...args);
                addConsoleLog({ type: 'log', message: args.map(a => String(a)).join(' ') });
              };

              iframeWindow.console.warn = (...args: any[]) => {
                originalConsole.warn(...args);
                addConsoleLog({ type: 'warn', message: args.map(a => String(a)).join(' ') });
              };

              iframeWindow.console.error = (...args: any[]) => {
                originalConsole.error(...args);
                addConsoleLog({ type: 'error', message: args.map(a => String(a)).join(' ') });
              };

              iframeWindow.addEventListener('error', (event: ErrorEvent) => {
                addConsoleLog({ type: 'error', message: event.message });
              });
            }
          }
        }
      } catch (error: any) {
        console.error('Preview compilation failed:', error);
        if (!cancelled) {
          addConsoleLog({ type: 'error', message: `Compilation failed: ${error?.message || String(error)}` });
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    const timer = setTimeout(updatePreview, 500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [files, isPreviewRunning, projectType, addConsoleLog]);

  return (
    <div className="h-full bg-background border-l border-border flex flex-col" data-testid="preview-pane">
      <div className="h-10 px-4 flex items-center justify-between border-b border-border">
        <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
          Preview
        </span>
        {isLoading && (
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
        )}
      </div>
      
      <div className="flex-1 bg-white">
        {!isPreviewRunning ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <p>Preview stopped. Click Run to start.</p>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            title="Preview"
            sandbox="allow-scripts allow-same-origin allow-modals"
            data-testid="preview-iframe"
          />
        )}
      </div>
    </div>
  );
}