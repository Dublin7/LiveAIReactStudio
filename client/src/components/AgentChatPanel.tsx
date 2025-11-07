import { useState } from 'react';
import { useIDEStore } from '@/store/useIDEStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Send, Bot, User as UserIcon, Sparkles } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DirectionSelector } from '@/components/DirectionSelector';
import { ConsciousnessSelector } from '@/components/ConsciousnessSelector';
import { useMutation } from '@tanstack/react-query';
import type { AgentResponse, ConsciousnessLayer } from '@shared/schema';
import { buildInitialGreeting } from '@/lib/agentGreeting';
import { getLayerById } from '@/lib/consciousness';

export function AgentChatPanel() {
  const [input, setInput] = useState('');
  const {
    chatMessages,
    chatOpen,
    toggleChat,
    addChatMessage,
    activeProposal,
    setActiveProposal,
    isAgentThinking,
    setAgentThinking,
    files,
    projectType,
    activeConsciousnessLayer,
  } = useIDEStore();

  // Send message to AI agent
  const sendMessageMutation = useMutation({
    mutationFn: async (variables: { message: string; layer: ConsciousnessLayer }) => {
      const { message, layer } = variables;
      
      // Collect all file contents
      const collectFiles = (fileNodes: any[]): any[] => {
        const result: any[] = [];
        for (const file of fileNodes) {
          if (file.type === 'file' && file.content !== undefined) {
            result.push({ path: file.path, content: file.content });
          }
          if (file.children) {
            result.push(...collectFiles(file.children));
          }
        }
        return result;
      };

      const fileContents = collectFiles(files);

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          projectType,
          consciousnessLayer: layer,
          files: fileContents,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to get AI response');
      }

      const data = await response.json() as AgentResponse;
      return { data, layer };
    },
    onSuccess: ({ data, layer }) => {
      // Add AI response message with the layer that was actually used for the request
      addChatMessage({
        role: 'assistant',
        content: data.message,
        consciousnessLayer: layer,
      });

      // Set active proposal for user to choose direction
      setActiveProposal({
        userRequest: input,
        directions: data.directions,
      });

      setAgentThinking(false);
    },
    onError: (error: any) => {
      addChatMessage({
        role: 'assistant',
        content: `❌ Error: ${error.message || 'Failed to get AI response'}`,
      });
      setAgentThinking(false);
    },
  });

  const handleSend = () => {
    if (!input.trim() || isAgentThinking) return;

    // Add user message
    addChatMessage({
      role: 'user',
      content: input,
    });

    setAgentThinking(true);
    // Capture the consciousness layer at dispatch time to ensure correct labeling
    sendMessageMutation.mutate({ message: input, layer: activeConsciousnessLayer });
    setInput('');
  };

  // Show initial greeting if no messages
  const showGreeting = chatMessages.length === 0;

  if (!chatOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
        onClick={toggleChat}
        data-testid="backdrop-agent-chat"
      />
      
      {/* Chat Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-96 bg-black border-l-2 border-purple-500/50 shadow-2xl shadow-purple-500/20 flex flex-col z-50">
        {/* Header */}
        <div className="flex flex-col gap-2 p-4 bg-gray-900 border-b border-purple-900/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Bot className="w-5 h-5 text-purple-400" />
                <div className="absolute inset-0 blur-md bg-purple-500/50" />
              </div>
              <h2 className="font-semibold text-purple-400 uppercase tracking-widest text-xs">Studio Agent</h2>
            </div>
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={toggleChat}
              data-testid="button-close-chat"
              className="text-purple-400 hover:text-purple-300"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Consciousness:</span>
            <ConsciousnessSelector />
          </div>
        </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        {showGreeting && (
          <div className="bg-accent/50 rounded-lg p-4 mb-4 border border-accent">
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold mb-2">Welcome to Studio Agent!</p>
                <p className="text-muted-foreground whitespace-pre-line">
                  {buildInitialGreeting(projectType)}
                </p>
              </div>
            </div>
          </div>
        )}

        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 mb-4 ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
            data-testid={`message-${msg.role}-${msg.id}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            
            <div
              className={`rounded-lg p-3 max-w-[80%] ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-accent'
              }`}
            >
              {msg.role === 'assistant' && msg.consciousnessLayer && (
                <div className="mb-2 pb-2 border-b border-border/50">
                  <span className="text-xs font-mono text-primary px-2 py-0.5 bg-primary/10 rounded-full" data-testid="message-consciousness-layer">
                    {getLayerById(msg.consciousnessLayer)?.name || msg.consciousnessLayer}
                  </span>
                </div>
              )}
              <p className="text-sm whitespace-pre-line">{msg.content}</p>
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <UserIcon className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
          </div>
        ))}

        {isAgentThinking && (
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-primary animate-pulse" />
            </div>
            <div className="bg-accent rounded-lg p-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        {/* Direction Selector */}
        {activeProposal && !isAgentThinking && (
          <div className="mt-4">
            <DirectionSelector proposal={activeProposal} />
          </div>
        )}
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Describe what you want to build..."
            disabled={isAgentThinking}
            data-testid="input-agent-message"
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isAgentThinking}
            data-testid="button-send-message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          AI will propose 3 different approaches for you to choose from
        </p>
      </div>
      </div>
    </>
  );
}
