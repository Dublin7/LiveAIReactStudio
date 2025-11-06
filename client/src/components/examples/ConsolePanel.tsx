import ConsolePanel from '../ConsolePanel';
import { useEffect } from 'react';
import { useIDEStore } from '@/store/useIDEStore';

export default function ConsolePanelExample() {
  const { addConsoleLog } = useIDEStore();

  useEffect(() => {
    addConsoleLog({ type: 'log', message: 'Application started successfully' });
    addConsoleLog({ type: 'warn', message: 'This is a warning message' });
    addConsoleLog({ type: 'error', message: 'This is an error message' });
  }, [addConsoleLog]);

  return (
    <div className="h-64 w-full bg-background">
      <ConsolePanel />
    </div>
  );
}