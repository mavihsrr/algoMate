import { Flame, Calendar } from "lucide-react";

const StreakCard = () => {
  const streak = 7;
  const weeklyTarget = 5;
  const completedDays = [true, true, false, true, true, true, true];
  const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="card-elevated p-6 card-hover">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-streak/10 rounded-xl flex items-center justify-center">
            <Flame className="w-6 h-6 text-streak animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Streak & XP</h3>
            <p className="text-sm text-neutral-500">Keep the momentum going!</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-streak">{streak}</div>
          <div className="text-xs text-neutral-400">day streak</div>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-neutral-500">Weekly Target</span>
          <span className="font-semibold text-foreground">{completedDays.filter(Boolean).length}/{weeklyTarget} days</span>
        </div>
        
        {/* Mini Calendar */}
        <div className="flex items-center justify-between">
          {dayLabels.map((day, index) => (
            <div key={day} className="flex flex-col items-center space-y-1">
              <span className="text-xs text-secondary">{day}</span>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  completedDays[index]
                    ? 'bg-success text-success-foreground'
                    : 'bg-muted'
                }`}
              >
                {completedDays[index] && (
                  <div className="w-2 h-2 bg-success-foreground rounded-full" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StreakCard;