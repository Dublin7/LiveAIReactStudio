import { Palette, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useIDEStore } from '@/store/useIDEStore';
import { themes } from '@/lib/themes';

export function ThemeSwitcher() {
  const { currentTheme, setTheme } = useIDEStore();
  const CurrentIcon = currentTheme.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          data-testid="button-theme-switcher"
          title="Change theme"
        >
          <CurrentIcon className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Choose Theme</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {themes.map((theme) => {
          const ThemeIcon = theme.icon;
          return (
            <DropdownMenuItem
              key={theme.id}
              onClick={() => setTheme(theme)}
              data-testid={`theme-option-${theme.id}`}
              className="cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <ThemeIcon className="w-4 h-4" />
                  <div>
                    <div className="font-medium">{theme.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {theme.description}
                    </div>
                  </div>
                </div>
                {currentTheme.id === theme.id && (
                  <Check className="w-4 h-4 text-primary" data-testid="theme-selected-check" />
                )}
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
