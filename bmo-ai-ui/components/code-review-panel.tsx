import { AlertCircle, Bug, CheckCircle } from 'lucide-react';

export function CodeReviewPanel() {
  const issues = [
    {
      id: '1',
      type: 'warning',
      icon: AlertCircle,
      title: 'yo... appointmentController.js has literally NO input validation 🤔',
      color: 'text-yellow-600',
      urgency: 'medium',
    },
    {
      id: '2',
      type: 'bug',
      icon: Bug,
      title: 'OKAY SO paymentService.js will CRASH if amount is null. like BOOM 💣 gone.',
      color: 'text-red-600',
      urgency: 'critical',
    },
    {
      id: '3',
      type: 'success',
      icon: CheckCircle,
      title: 'routes.js is *chef\'s kiss* clean tho! seriously well structured ✨',
      color: 'text-green-600',
      urgency: 'none',
    },
  ];

  return (
    <div className="w-80 bg-card border-l-4 border-accent/30 p-6 flex flex-col gap-6 overflow-y-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
          <span>🔍</span> Code Review
        </h2>
        <p className="text-xs text-muted-foreground">BMO's hot takes ↓</p>

        {/* PR Info */}
        <div className="bg-gradient-to-br from-secondary/40 to-primary/20 rounded-2xl p-4 space-y-2 border-2 border-accent/30 mt-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">📌 Pull Request</p>
          <p className="font-bold text-foreground text-sm">Add Appointment Booking API</p>
          <p className="text-xs text-muted-foreground">by dev_kaiwalya • just now</p>
        </div>
      </div>

      {/* Issues */}
      <div className="space-y-2">
        {issues.map((issue) => {
          const IconComponent = issue.icon;
          const bgColor = issue.urgency === 'critical' ? 'bg-red-100/40' : issue.urgency === 'medium' ? 'bg-yellow-100/40' : 'bg-green-100/40';
          const borderColor = issue.urgency === 'critical' ? 'border-red-200' : issue.urgency === 'medium' ? 'border-yellow-200' : 'border-green-200';
          return (
            <div
              key={issue.id}
              className={`${bgColor} ${borderColor} rounded-xl p-3 space-y-2 border-2 hover:shadow-md transition-all`}
            >
              <div className="flex items-start gap-3">
                <IconComponent size={20} className={`${issue.color} flex-shrink-0 mt-0.5`} />
                <p className="text-sm text-foreground leading-snug font-medium">{issue.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Suggested Fix */}
      <div className="space-y-3 pt-4 border-t-2 border-border">
        <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
          <span>✨</span> Let me fix that for ya
        </h3>
        <div className="bg-foreground/5 rounded-xl p-4 overflow-x-auto border border-border">
          <pre className="font-mono text-xs text-foreground leading-relaxed whitespace-pre-wrap break-words">
            {`function bookAppointment(
  req, res
) {
  if (!req.body.date) {
    return res
      .status(400)
      .send("Date required!");
  }
  // rest of logic...
}`}
          </pre>
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 active:scale-95 transition-all text-primary-foreground rounded-full py-3 text-sm font-bold uppercase tracking-wide">
        Copy Fix →
      </button>
    </div>
  );
}
