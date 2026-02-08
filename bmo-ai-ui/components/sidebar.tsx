import { Github, Zap } from 'lucide-react';

export function Sidebar() {
  const files = [
    'server.js',
    'authController.js',
    'userModel.js',
    'db.js',
    'routes.js',
    'paymentService.js',
    'appointmentController.js',
  ];

  return (
    <div className="w-64 bg-card border-r border-border p-6 flex flex-col gap-6 overflow-y-auto">
      {/* Logo with Personality */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl flex items-center justify-center animate-float shadow-lg">
          <span className="text-lg font-bold text-foreground">₿</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">BMO.ai</h1>
          <p className="text-xs text-muted-foreground">Your friendly code buddy</p>
        </div>
      </div>

      {/* GitHub Repo with Personality */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase tracking-wider font-semibold">
          <Github size={14} />
          <span>Your Code Home</span>
        </div>
        <div className="bg-background rounded-2xl p-4 border-2 border-accent/20 hover:border-accent/40 transition-colors cursor-pointer">
          <p className="font-mono text-sm font-bold text-foreground">bharat-healthcare-api</p>
          <p className="text-xs text-muted-foreground mt-1">main branch • keeping it real</p>
        </div>
      </div>

      {/* Files with Fun */}
      <div className="space-y-2">
        <p className="text-muted-foreground text-xs uppercase tracking-wider font-bold">📁 Your Files</p>
        <div className="space-y-1">
          {files.map((file, idx) => (
            <div
              key={file}
              className="px-3 py-2 rounded-xl text-sm text-foreground hover:bg-secondary/40 hover:text-foreground cursor-pointer transition-all hover:translate-x-1"
            >
              <span className="text-xs mr-2">
                {idx % 3 === 0 ? '⚙️' : idx % 3 === 1 ? '📦' : '🔌'}
              </span>
              {file}
            </div>
          ))}
        </div>
      </div>

      {/* Stats with Flavor */}
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="bg-secondary/30 rounded-xl p-3 space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Indexed Files</span>
            <span className="text-primary font-bold bg-primary/20 px-2 py-1 rounded-lg">7</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Brain Power</span>
            <span className="text-accent font-bold bg-accent/20 px-2 py-1 rounded-lg">312</span>
          </div>
        </div>
      </div>

      {/* Status with Character */}
      <div className="mt-auto pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-foreground bg-primary/20 rounded-xl p-2 px-3">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="font-semibold">All systems go! Ready to code? 🚀</span>
        </div>
      </div>
    </div>
  );
}
