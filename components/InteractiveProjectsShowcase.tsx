import { CheckCircle, ExternalLink, Github } from "lucide-react";
import { toast } from "sonner";
import { useProgress } from "./ProgressContext";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";

export function InteractiveProjectsShowcase() {
  const { progress, completeProject } = useProgress();

  const phase1Projects = [
    {
      id: "portfolio-website",
      title: "Portfolio Website",
      description: "Personal portfolio showcasing skills and projects",
      tech: ["React", "CSS", "Responsive Design"],
      status: "Hosted Online",
      difficulty: "Beginner"
    },
    {
      id: "todo-app",
      title: "To-do App",
      description: "Interactive task management application",
      tech: ["React", "JavaScript", "Local Storage"],
      status: "React-based",
      difficulty: "Beginner"
    },
    {
      id: "blog-auth",
      title: "Blog with Authentication",
      description: "Full-stack blog platform with user authentication",
      tech: ["Node.js", "Express", "MongoDB", "JWT"],
      status: "Fullstack",
      difficulty: "Intermediate"
    },
    {
      id: "ecommerce-site",
      title: "E-commerce Site",
      description: "Complete booking/e-commerce platform with CRUD operations",
      tech: ["React", "Node.js", "MongoDB", "REST APIs"],
      status: "CRUD & APIs",
      difficulty: "Intermediate"
    }
  ];

  const phase2Projects = [
    {
      id: "grade-predictor",
      title: "Student Grade Predictor",
      description: "ML model to predict student performance based on various factors",
      tech: ["Python", "Scikit-learn", "Pandas"],
      status: "Core Track",
      phase: "Months 4-6",
      difficulty: "Intermediate"
    },
    {
      id: "sentiment-analysis",
      title: "Sentiment Analysis App",
      description: "NLP application for analyzing text sentiment",
      tech: ["Python", "NLTK", "Scikit-learn"],
      status: "Core Track",
      phase: "Months 4-6",
      difficulty: "Intermediate"
    },
    {
      id: "market-basket",
      title: "Market Basket Analyzer",
      description: "Recommendation system for retail analytics",
      tech: ["Python", "Pandas", "Association Rules"],
      status: "Core Track",
      phase: "Months 4-6",
      difficulty: "Intermediate"
    },
    {
      id: "notes-summarizer",
      title: "AI Notes Summarizer Bot",
      description: "PDF input processing with summary generation and quiz creation",
      tech: ["TensorFlow", "NLP", "FastAPI"],
      status: "Advanced Track",
      phase: "Months 7-9",
      difficulty: "Advanced"
    },
    {
      id: "resume-ranker",
      title: "AI Resume Ranker",
      description: "Intelligent resume screening and interview coaching system",
      tech: ["Deep Learning", "NLP", "Streamlit"],
      status: "Advanced Track",
      phase: "Months 7-9",
      difficulty: "Advanced"
    },
    {
      id: "image-classifier",
      title: "Real-time Image Classifier",
      description: "Computer vision app with live webcam input processing",
      tech: ["TensorFlow", "Computer Vision", "Gradio"],
      status: "Advanced Track",
      phase: "Months 7-9",
      difficulty: "Advanced"
    }
  ];

  const handleCompleteProject = (projectId: string, projectTitle: string) => {
    completeProject(projectId);
    toast.success(`🎉 ${projectTitle} completed! Great job!`);
  };

  const isCompleted = (projectId: string) => progress.completedProjects.includes(projectId);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const phase1Completed = phase1Projects.filter(p => isCompleted(p.id)).length;
  const phase2Completed = phase2Projects.filter(p => isCompleted(p.id)).length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl mb-2">🚀 Interactive Project Portfolio</h2>
        <p className="text-muted-foreground">
          Track your progress and mark projects as completed
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span>Phase 1 Progress</span>
              <Badge variant={phase1Completed === phase1Projects.length ? "default" : "secondary"}>
                {phase1Completed}/{phase1Projects.length}
              </Badge>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 mt-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${(phase1Completed / phase1Projects.length) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span>Phase 2 Progress</span>
              <Badge variant={phase2Completed === phase2Projects.length ? "default" : "secondary"}>
                {phase2Completed}/{phase2Projects.length}
              </Badge>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 mt-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${(phase2Completed / phase2Projects.length) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Phase 1 Projects */}
      <div>
        <h3 className="text-2xl mb-4 flex items-center gap-2">
          🔹 Phase 1: Fullstack Projects
          <Badge variant="outline">Months 1-3</Badge>
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {phase1Projects.map((project) => {
            const completed = isCompleted(project.id);
            return (
              <Card key={project.id} className={`hover:shadow-lg transition-all duration-300 ${completed ? 'ring-2 ring-green-500/20 bg-green-50/30 dark:bg-green-950/10' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={completed}
                        onCheckedChange={() => {
                          if (!completed) {
                            handleCompleteProject(project.id, project.title);
                          }
                        }}
                        className="mt-1"
                      />
                      <div>
                        <CardTitle className={`text-lg ${completed ? 'line-through text-muted-foreground' : ''}`}>
                          {project.title}
                        </CardTitle>
                        {completed && (
                          <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm mt-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>Completed!</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <Badge variant="secondary" className="text-xs">
                        {project.status}
                      </Badge>
                      <Badge className={`text-xs ${getDifficultyColor(project.difficulty)}`}>
                        {project.difficulty}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs" disabled={!completed}>
                      <Github className="h-3 w-3 mr-1" />
                      Code
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs" disabled={!completed}>
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Phase 2 Projects */}
      <div>
        <h3 className="text-2xl mb-4 flex items-center gap-2">
          🔹 Phase 2: AI/ML Projects
          <Badge variant="outline">Months 4-12</Badge>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phase2Projects.map((project) => {
            const completed = isCompleted(project.id);
            return (
              <Card key={project.id} className={`hover:shadow-lg transition-all duration-300 ${completed ? 'ring-2 ring-green-500/20 bg-green-50/30 dark:bg-green-950/10' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={completed}
                        onCheckedChange={() => {
                          if (!completed) {
                            handleCompleteProject(project.id, project.title);
                          }
                        }}
                        className="mt-1"
                      />
                      <div>
                        <CardTitle className={`text-lg ${completed ? 'line-through text-muted-foreground' : ''}`}>
                          {project.title}
                        </CardTitle>
                        {completed && (
                          <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm mt-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>Completed!</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <Badge variant="secondary" className="text-xs">
                        {project.status}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {project.phase}
                      </Badge>
                      <Badge className={`text-xs ${getDifficultyColor(project.difficulty)}`}>
                        {project.difficulty}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs" disabled={!completed}>
                      <Github className="h-3 w-3 mr-1" />
                      Code
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs" disabled={!completed}>
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Completion Celebration */}
      {(phase1Completed === phase1Projects.length || phase2Completed === phase2Projects.length) && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border-2 border-green-300">
          <CardContent className="p-6 text-center">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl mb-2">Congratulations!</h3>
            <p className="text-muted-foreground">
              {phase1Completed === phase1Projects.length && phase2Completed === phase2Projects.length
                ? "You've completed all projects! You're ready for the job market!"
                : phase1Completed === phase1Projects.length
                  ? "Phase 1 complete! Ready for AI/ML challenges!"
                  : "Phase 2 complete! You're an AI/ML expert!"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}