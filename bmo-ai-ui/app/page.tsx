'use client';

import { Sidebar } from '@/components/sidebar';
import { ChatPanel } from '@/components/chat-panel';
import { CodeReviewPanel } from '@/components/code-review-panel';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [reviewOpen, setReviewOpen] = useState(true);

  return (
    <main className="h-screen bg-background flex overflow-hidden">
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50 flex gap-2">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-card border border-border p-2 rounded-lg text-foreground"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform fixed md:relative z-40 h-full bg-card border-r border-border md:w-64 w-64`}
      >
        <Sidebar />
      </div>

      {/* Chat Panel */}
      <ChatPanel />

      {/* Code Review Panel */}
      <div
        className={`${
          reviewOpen ? 'translate-x-0' : 'translate-x-full'
        } md:translate-x-0 transition-transform fixed md:relative z-30 h-full right-0 md:w-80 w-80 bg-card`}
      >
        <CodeReviewPanel />
      </div>

      {/* Mobile overlay */}
      {(sidebarOpen || reviewOpen) && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-20"
          onClick={() => {
            setSidebarOpen(false);
            setReviewOpen(false);
          }}
        />
      )}
    </main>
  );
}
