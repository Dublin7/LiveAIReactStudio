import { useState } from 'react';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, Trash2, Edit2 } from 'lucide-react';
import { useIDEStore, type FileNode } from '@/store/useIDEStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface FileTreeItemProps {
  file: FileNode;
  depth: number;
}

function FileTreeItem({ file, depth }: FileTreeItemProps) {
  const { activeFilePath, setActiveFile, deleteFile, renameFile } = useIDEStore();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isRenaming, setIsRenaming] = useState(false);
  const [newName, setNewName] = useState(file.name);
  const [showActions, setShowActions] = useState(false);

  const isActive = activeFilePath === file.path;
  const isFolder = file.type === 'folder';

  const handleClick = () => {
    if (isFolder) {
      setIsExpanded(!isExpanded);
    } else {
      setActiveFile(file.path);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete ${file.name}?`)) {
      deleteFile(file.path);
    }
  };

  const handleRename = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRenaming(true);
    setNewName(file.name);
  };

  const handleRenameSubmit = () => {
    if (newName && newName !== file.name) {
      renameFile(file.path, newName);
    }
    setIsRenaming(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRenameSubmit();
    } else if (e.key === 'Escape') {
      setIsRenaming(false);
      setNewName(file.name);
    }
  };

  return (
    <div>
      <div
        className={`
          flex items-center gap-2 px-4 py-1.5 cursor-pointer hover-elevate
          ${isActive ? 'bg-primary/10 text-primary border-l-2 border-primary' : ''}
        `}
        style={{ paddingLeft: `${depth * 1.5 + 1}rem` }}
        onClick={handleClick}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
        data-testid={`file-${file.path}`}
      >
        {isFolder && (
          isExpanded ? (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          )
        )}
        
        {!isFolder && <File className="w-4 h-4 text-muted-foreground" />}
        {isFolder && (
          isExpanded ? (
            <FolderOpen className="w-4 h-4 text-primary" />
          ) : (
            <Folder className="w-4 h-4 text-primary" />
          )
        )}
        
        {isRenaming ? (
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={handleKeyDown}
            className="h-6 text-sm"
            autoFocus
            onClick={(e) => e.stopPropagation()}
            data-testid="input-rename"
          />
        ) : (
          <span className="text-sm flex-1">{file.name}</span>
        )}
        
        {showActions && !isRenaming && (
          <div className="flex gap-1 ml-auto" onClick={(e) => e.stopPropagation()}>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6"
              onClick={handleRename}
              data-testid={`button-rename-${file.path}`}
            >
              <Edit2 className="w-3 h-3" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6"
              onClick={handleDelete}
              data-testid={`button-delete-${file.path}`}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        )}
      </div>
      
      {isFolder && isExpanded && file.children && (
        <div>
          {file.children.map((child) => (
            <FileTreeItem key={child.id} file={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FileExplorer() {
  const { files, createFile } = useIDEStore();
  const [showNewFile, setShowNewFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');

  const handleCreateFile = () => {
    if (newFileName) {
      createFile('src', newFileName, 'file');
      setNewFileName('');
      setShowNewFile(false);
    }
  };

  return (
    <div className="h-full bg-background border-r border-border flex flex-col" data-testid="file-explorer">
      <div className="h-10 px-4 flex items-center justify-between border-b border-border">
        <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
          Files
        </span>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6"
          onClick={() => setShowNewFile(true)}
          data-testid="button-new-file"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {files.map((file) => (
          <FileTreeItem key={file.id} file={file} depth={0} />
        ))}
        
        {showNewFile && (
          <div className="px-4 py-2">
            <Input
              placeholder="New file name..."
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateFile();
                if (e.key === 'Escape') setShowNewFile(false);
              }}
              onBlur={() => setShowNewFile(false)}
              className="h-8 text-sm"
              autoFocus
              data-testid="input-new-file"
            />
          </div>
        )}
      </div>
    </div>
  );
}