import { useState } from 'react';
import { AgentProposal, AgentDirection } from '@/store/useIDEStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Code, FileText, Zap, Shield, Rocket } from 'lucide-react';
import { useIDEStore } from '@/store/useIDEStore';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface DirectionSelectorProps {
  proposal: AgentProposal;
}

const DIRECTION_META = {
  A: {
    icon: Zap,
    label: 'Performance & Purity',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
  },
  B: {
    icon: Shield,
    label: 'Robustness & Readability',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
  },
  C: {
    icon: Rocket,
    label: 'Simplicity & Speed',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
};

export function DirectionSelector({ proposal }: DirectionSelectorProps) {
  const { applyDirectionChanges } = useIDEStore();
  const [selectedDirection, setSelectedDirection] = useState<AgentDirection | null>(null);
  const [expandedFiles, setExpandedFiles] = useState<Record<AgentDirection, boolean>>({
    A: false,
    B: false,
    C: false,
  });

  const handleApply = (direction: AgentDirection) => {
    applyDirectionChanges(direction);
  };

  const toggleFilePreview = (direction: AgentDirection) => {
    setExpandedFiles(prev => ({
      ...prev,
      [direction]: !prev[direction],
    }));
  };

  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-muted-foreground mb-2">
        Choose your approach:
      </div>

      {(['A', 'B', 'C'] as AgentDirection[]).map((direction) => {
        const directionData = proposal.directions[direction];
        const meta = DIRECTION_META[direction];
        const Icon = meta.icon;
        const isSelected = selectedDirection === direction;
        const fileCount = Object.keys(directionData.fileChanges).length;

        return (
          <Card
            key={direction}
            className={`p-4 transition-all hover-elevate ${
              isSelected ? 'ring-2 ring-primary' : ''
            }`}
            data-testid={`direction-card-${direction}`}
          >
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`${meta.bgColor} p-2 rounded-lg flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${meta.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm">Direction {direction}</h4>
                      <Badge variant="outline" className="text-xs">
                        {meta.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {directionData.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Reasoning */}
              <div className="text-sm bg-accent/50 rounded-md p-3">
                <p className="text-muted-foreground">{directionData.reasoning}</p>
              </div>

              {/* File Changes Preview */}
              <Collapsible
                open={expandedFiles[direction]}
                onOpenChange={() => toggleFilePreview(direction)}
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between"
                    data-testid={`button-toggle-files-${direction}`}
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span className="text-xs">
                        {fileCount} file{fileCount !== 1 ? 's' : ''} will be modified
                      </span>
                    </span>
                    <Code className="w-4 h-4" />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2">
                  <div className="space-y-2 bg-muted/50 rounded-md p-3">
                    {Object.entries(directionData.fileChanges).map(([path, content]) => (
                      <div
                        key={path}
                        className="text-xs font-mono bg-background rounded p-2"
                        data-testid={`file-preview-${direction}-${path}`}
                      >
                        <div className="font-semibold text-primary mb-1">{path}</div>
                        <div className="text-muted-foreground text-[10px] line-clamp-3">
                          {content.substring(0, 150)}...
                        </div>
                      </div>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Action Button */}
              <Button
                onClick={() => handleApply(direction)}
                variant={isSelected ? 'default' : 'outline'}
                className="w-full"
                data-testid={`button-apply-${direction}`}
              >
                <Check className="w-4 h-4 mr-2" />
                Apply Direction {direction}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
