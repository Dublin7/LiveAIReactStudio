import { ProjectType } from '@shared/schema';

export function buildInitialGreeting(projectType: ProjectType): string {
  const modeName = projectType === 'react' ? 'LiveReact Studio (React)' : 'StaticWeb Studio (HTML)';
  return `I see you are in ${modeName} mode.

What feature can I help you build, refactor, or fix today? I will propose a solution with three development directions:

**Direction A**: Performance & Purity
**Direction B**: Robustness & Readability
**Direction C**: Simplicity & Speed-to-Market

Just describe what you want to build, and I'll give you three approaches to choose from! 🚀`;
}
