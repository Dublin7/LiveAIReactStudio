import { AlertCircle, Info, AlertTriangle, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { useIDEStore, type ConsoleLog } from '@/store/useIDEStore';
import { Button } from '@/components/ui/button';

function ConsoleLogItem({ log }: { log: ConsoleLog }) {
  const Icon = log.type === 'error' ? AlertCircle : log.type === 'warn' ? AlertTriangle : Info;
  const colorClass = log.type === 'error' 
    ? 'text-red-400' 
    : log.type === 'warn' 
    ? 'text-yellow-400' 
    : 'text-foreground';

  return (
    <div 
      className="px-4 py-2 text-xs font-mono border-b border-border flex items-start gap-2"
      data-testid={`console-log-${log.type}`}
    >
      <Icon className={`w-4 h-4 flex-shrink-0 ${colorClass}`} />
      <span className={colorClass}>{log.message}</span>
    </div>
  );
}

export default function ConsolePanel() {
  const { consoleLogs, consoleExpanded, clearConsoleLogs, toggleConsole } = useIDEStore();

  return (
    <div 
      className={`border-t border-border bg-card transition-all ${
        consoleExpanded ? 'h-48' : 'h-10'
      }`}
      data-testid="console-panel"
    >
      <div className="h-10 px-4 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
            Console
          </span>
          <span className="text-xs text-muted-foreground">
            ({consoleLogs.length})
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={clearConsoleLogs}
            data-testid="button-clear-console"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={toggleConsole}
            data-testid="button-toggle-console"
          >
            {consoleExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
      
      {consoleExpanded && (
        <div className="h-[calc(100%-2.5rem)] overflow-y-auto">
          {consoleLogs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
              No console messages
            </div>
          ) : (
            consoleLogs.map((log) => (
              <ConsoleLogItem key={log.id} log={log} />
            ))
          )}
        </div>
      )}
    </div>
  );
}