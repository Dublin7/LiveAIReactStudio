import { useIDEStore } from '@/store/useIDEStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { consciousnessLayers, getLayerById } from '@/lib/consciousness';
import { Check, Sparkles } from 'lucide-react';

export function ConsciousnessSelector() {
  const { activeConsciousnessLayer, setConsciousnessLayer } = useIDEStore();
  const currentLayer = getLayerById(activeConsciousnessLayer);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          data-testid="button-consciousness-selector"
          className="gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-medium">
            {currentLayer?.name || 'Select Persona'}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-wider">
          Consciousness Layer
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-96 overflow-y-auto">
          {consciousnessLayers.map((layer) => (
            <DropdownMenuItem
              key={layer.id}
              onClick={() => setConsciousnessLayer(layer.id)}
              data-testid={`consciousness-layer-${layer.id}`}
              className="cursor-pointer flex flex-col items-start gap-1 p-3"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground">
                    L{layer.layer}
                  </span>
                  <span className="font-semibold text-sm">{layer.name}</span>
                </div>
                {activeConsciousnessLayer === layer.id && (
                  <Check className="w-4 h-4 text-primary" data-testid="consciousness-selected-check" />
                )}
              </div>
              <p className="text-xs text-muted-foreground italic">
                {layer.role}
              </p>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {layer.description}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                  {layer.tone}
                </span>
              </div>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
