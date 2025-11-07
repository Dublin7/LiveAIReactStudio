import { Code, FileCode } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useIDEStore, type ProjectType } from '@/store/useIDEStore';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useState } from 'react';

export default function ProjectTypeSelector() {
  const { projectType, setProjectType } = useIDEStore();
  const [pendingType, setPendingType] = useState<ProjectType | null>(null);

  const handleValueChange = (value: string) => {
    const newType = value as ProjectType;
    if (newType !== projectType) {
      setPendingType(newType);
    }
  };

  const confirmSwitch = () => {
    if (pendingType) {
      setProjectType(pendingType);
      setPendingType(null);
    }
  };

  const cancelSwitch = () => {
    setPendingType(null);
  };

  return (
    <>
      <Select value={projectType} onValueChange={handleValueChange}>
        <SelectTrigger 
          className="w-[140px] h-8"
          data-testid="select-project-type"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="react" data-testid="option-react">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span>React</span>
            </div>
          </SelectItem>
          <SelectItem value="html" data-testid="option-html">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4" />
              <span>HTML</span>
            </div>
          </SelectItem>
        </SelectContent>
      </Select>

      <AlertDialog open={pendingType !== null} onOpenChange={(open) => !open && cancelSwitch()}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Switch Project Type?</AlertDialogTitle>
            <AlertDialogDescription>
              Switching from <strong>{projectType === 'react' ? 'React' : 'HTML'}</strong> to{' '}
              <strong>{pendingType === 'react' ? 'React' : 'HTML'}</strong> mode will replace your current files with the default template.
              <br /><br />
              Your current work will be lost. Make sure to download your project first if you want to keep it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-switch">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmSwitch} data-testid="button-confirm-switch">
              Switch Mode
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
