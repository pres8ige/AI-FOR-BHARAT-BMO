'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

interface Message {
  id: string;
  role: 'user' | 'bmo';
  content: string;
  emoji?: string;
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'user',
      content: 'hey BMO! can you check out my code? 👀',
    },
    {
      id: '2',
      role: 'bmo',
      content: 'OH BOY OH BOY! 🤩 I just slurped up all 7 of your files and WOW you\'ve been busy! Healthcare booking system? That\'s AWESOME but also like... *spicy* from a security perspective 😅',
      emoji: '🤩',
    },
    {
      id: '3',
      role: 'user',
      content: 'um... spicy?? what do you mean?',
    },
    {
      id: '4',
      role: 'bmo',
      content: 'So your auth lives in authController.js which is cool and all, but I found something that made my circuits tingle in a BAD way 😬 JWT tokens with no expiry? *That\'s* the spice, friend!',
      emoji: '😬',
    },
    {
      id: '5',
      role: 'user',
      content: 'oh no... what else?',
    },
    {
      id: '6',
      role: 'bmo',
      content: 'Passwords. No hashing. Just... sitting there. NAKED. Like imagine leaving your front door open with a sign that says "please steal my stuff" 😱 Let me show you how to fix it!',
      emoji: '😱',
    },
  ]);

  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate BMO response
    setTimeout(() => {
      const bmoMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bmo',
        content: 'I\'m analyzing your code... 🤖 Let me check all the details and get back to you!',
        emoji: '🤖',
      };
      setMessages((prev) => [...prev, bmoMessage]);
    }, 500);
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Top Bar */}
      <div className="border-b-4 border-accent/20 bg-gradient-to-r from-card/50 to-secondary/20 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
          <div>
            <h2 className="font-bold text-lg text-foreground">BMO here! 👋</h2>
            <p className="text-xs text-muted-foreground">scanning your codebase with ✨ vibes</p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={`flex animate-slide-in-left ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {message.role === 'user' ? (
              <div className="max-w-md bg-primary text-primary-foreground rounded-3xl px-5 py-3 shadow-lg hover:shadow-xl transition-shadow">
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>
            ) : (
              <div className="max-w-md bg-gradient-to-br from-secondary via-primary/30 to-secondary rounded-3xl px-5 py-3 shadow-lg border-2 border-accent/30 hover:border-accent/50 transition-all">
                <p className="text-sm text-foreground leading-relaxed font-medium">{message.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="border-t-4 border-accent/20 bg-gradient-to-r from-card/40 to-background px-8 py-5">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="tell me what's on your mind... 💭"
            className="flex-1 bg-white border-2 border-border rounded-full px-6 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all shadow-sm"
          />
          <button
            onClick={handleSend}
            className="bg-gradient-to-r from-primary to-accent hover:shadow-lg text-primary-foreground rounded-full p-3 transition-all hover:scale-105 active:scale-95 font-semibold"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
