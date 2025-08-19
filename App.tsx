import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Progress } from "./components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { CalendarDays, Code, Brain, Target, BookOpen, Trophy, Briefcase, Users, BarChart3 } from "lucide-react";
import { PhaseCard } from "./components/PhaseCard";
import { InteractiveSkillsGrid } from "./components/InteractiveSkillsGrid";
import { InteractiveProjectsShowcase } from "./components/InteractiveProjectsShowcase";
import { MonthlyRoadmap } from "./components/MonthlyRoadmap";
import { CareerPathways } from "./components/CareerPathways";
import { ProgressDashboard } from "./components/ProgressDashboard";
import { ProgressProvider, useProgress } from "./components/ProgressContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Toaster } from "./components/ui/sonner";

function AppContent() {
  const { progress } = useProgress();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/5 to-accent/10 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-6 mb-8">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                LS
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl mb-2">🧠 Personalized Career Roadmap</h1>
              <h2 className="text-2xl text-muted-foreground">Liba Sherin</h2>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Trophy className="h-3 w-3" />
                  {progress.achievedMilestones.length} Milestones
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  {progress.currentStreak} Day Streak
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Background
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">🎓 BCA Graduate</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">🐍 4-month Python Bootcamp</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">👩‍🏫 Part-time Tutor</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  Strong communication & teaching skills
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Goal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">
                  To become a job-ready AI/ML + Fullstack Developer capable of building 
                  end-to-end products, contributing to real-world projects, and qualifying 
                  for startup or tech roles in development, data science, or AI product teams.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="h-5 w-5" />
                  Currently Enrolled
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Scrimba Fullstack Course</span>
                    <Badge>{progress.scrimbaProgress}%</Badge>
                  </div>
                  <Progress value={progress.scrimbaProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground">3 hours/day</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Unix² AI/ML Program</span>
                    <Badge>{progress.unixProgress}%</Badge>
                  </div>
                  <Progress value={progress.unixProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground">3 hours/day</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="dashboard" className="space-y-8">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="phases">Learning Phases</TabsTrigger>
            <TabsTrigger value="skills">Skills & Tools</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="career">Career Paths</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <ProgressDashboard />
          </TabsContent>

          <TabsContent value="phases" className="space-y-8">
            <div className="grid gap-8">
              <PhaseCard
                phase="1"
                title="Scrimba Fullstack Developer Track"
                duration="Months 1–3"
                focus="Build strong frontend & backend web development foundations"
                icon={<Code className="h-6 w-6" />}
                color="blue"
              />
              <PhaseCard
                phase="2"
                title="Unix² AI/ML Engineer Program"
                duration="Months 4–12"
                focus="Build industry-ready skills in Data Science, AI/ML, and Deployment"
                icon={<Brain className="h-6 w-6" />}
                color="purple"
              />
            </div>
          </TabsContent>

          <TabsContent value="skills">
            <InteractiveSkillsGrid />
          </TabsContent>

          <TabsContent value="projects">
            <InteractiveProjectsShowcase />
          </TabsContent>

          <TabsContent value="timeline">
            <MonthlyRoadmap />
          </TabsContent>

          <TabsContent value="career">
            <CareerPathways />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ProgressProvider>
        <AppContent />
        <Toaster />
      </ProgressProvider>
    </ErrorBoundary>
  );
}