import { Calendar, CheckCircle, Flame, Target, Trophy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useProgress } from "./ProgressContext";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";

export function ProgressDashboard() {
  const { progress, logDailyProgress, updateCourseProgress, resetProgress } = useProgress();
  const [dailyHours, setDailyHours] = useState("");
  const [dailyTasks, setDailyTasks] = useState("");

  const handleLogProgress = () => {
    const hours = parseFloat(dailyHours) || 0;
    const tasks = parseInt(dailyTasks) || 0;

    if (hours > 0 || tasks > 0) {
      logDailyProgress(hours, tasks);
      setDailyHours("");
      setDailyTasks("");
      toast.success("Daily progress logged! 🎉");

      if (hours >= 3) {
        toast.success("Daily goal achieved! Keep the streak going! 🔥");
      }
    }
  };

  const todaysProgress = progress.dailyGoals.find(
    goal => goal.date === new Date().toDateString()
  );

  const overallProgress = Math.round((progress.scrimbaProgress * 0.25) + (progress.unixProgress * 0.75));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">📊 Progress Dashboard</h2>
          <p className="text-muted-foreground">Track your daily progress and achievements</p>
        </div>
        <Button variant="outline" size="sm" onClick={resetProgress}>
          Reset Progress
        </Button>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="metric-card">
          <div className="text-2xl font-bold text-gray-900 mb-1">{overallProgress}%</div>
          <p className="text-sm text-gray-600">Overall Progress</p>
          <div className="progress-bar mt-2">
            <div className="progress-fill" style={{ width: `${overallProgress}%` }}></div>
          </div>
        </div>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-1 text-2xl mb-1">
              <Flame className="h-5 w-5 text-orange-500" />
              {progress.currentStreak}
            </div>
            <p className="text-sm text-muted-foreground">Current Streak</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">{progress.totalProjectsCompleted}</div>
            <p className="text-sm text-muted-foreground">Projects Completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-1">{progress.totalHoursStudied.toFixed(1)}h</div>
            <p className="text-sm text-muted-foreground">Total Hours Studied</p>
          </CardContent>
        </Card>
      </div>

      {/* Daily Progress Logging */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Today's Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {todaysProgress ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Hours Studied Today</span>
                <Badge variant={todaysProgress.goalMet ? "default" : "secondary"}>
                  {todaysProgress.hoursStudied}h / 3h goal
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Tasks Completed</span>
                <Badge variant="outline">{todaysProgress.tasksCompleted}</Badge>
              </div>
              <div className="flex items-center gap-2">
                {todaysProgress.goalMet ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600 dark:text-green-400">Daily goal achieved! 🎉</span>
                  </>
                ) : (
                  <>
                    <Target className="h-4 w-4 text-orange-500" />
                    <span className="text-sm text-muted-foreground">
                      {(3 - todaysProgress.hoursStudied).toFixed(1)}h remaining to reach goal
                    </span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-2">
                <Label htmlFor="hours">Hours Studied Today</Label>
                <Input
                  id="hours"
                  type="number"
                  step="0.5"
                  placeholder="2.5"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tasks">Tasks Completed</Label>
                <Input
                  id="tasks"
                  type="number"
                  placeholder="5"
                  value={dailyTasks}
                  onChange={(e) => setDailyTasks(e.target.value)}
                />
              </div>
              <Button onClick={handleLogProgress} className="w-full">
                Log Progress
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Interactive Course Progress */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Scrimba Fullstack Course</span>
              <Badge>{progress.scrimbaProgress}%</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress.scrimbaProgress}%` }}></div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateCourseProgress('scrimba', progress.scrimbaProgress + 10)}
              >
                +10%
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateCourseProgress('scrimba', progress.scrimbaProgress + 25)}
              >
                Complete Module
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Unix² AI/ML Program</span>
              <Badge>{progress.unixProgress}%</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={progress.unixProgress} className="h-3" />
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateCourseProgress('unix', progress.unixProgress + 5)}
              >
                +5%
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateCourseProgress('unix', progress.unixProgress + 15)}
              >
                Complete Week
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            Achievements & Milestones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center space-y-2">
              <div className={`text-3xl ${progress.longestStreak >= 7 ? '' : 'grayscale opacity-50'}`}>🔥</div>
              <p className="text-sm">Week Streak</p>
              <Badge variant={progress.longestStreak >= 7 ? "default" : "secondary"}>
                {progress.longestStreak >= 7 ? "Achieved!" : "7 days needed"}
              </Badge>
            </div>

            <div className="text-center space-y-2">
              <div className={`text-3xl ${progress.totalProjectsCompleted >= 5 ? '' : 'grayscale opacity-50'}`}>🚀</div>
              <p className="text-sm">Project Master</p>
              <Badge variant={progress.totalProjectsCompleted >= 5 ? "default" : "secondary"}>
                {progress.totalProjectsCompleted}/5
              </Badge>
            </div>

            <div className="text-center space-y-2">
              <div className={`text-3xl ${progress.totalHoursStudied >= 50 ? '' : 'grayscale opacity-50'}`}>⏰</div>
              <p className="text-sm">Time Master</p>
              <Badge variant={progress.totalHoursStudied >= 50 ? "default" : "secondary"}>
                {progress.totalHoursStudied.toFixed(0)}/50 hours
              </Badge>
            </div>

            <div className="text-center space-y-2">
              <div className={`text-3xl ${progress.scrimbaProgress >= 100 ? '' : 'grayscale opacity-50'}`}>🎓</div>
              <p className="text-sm">Graduate</p>
              <Badge variant={progress.scrimbaProgress >= 100 ? "default" : "secondary"}>
                {progress.scrimbaProgress >= 100 ? "Achieved!" : "Complete Course"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}