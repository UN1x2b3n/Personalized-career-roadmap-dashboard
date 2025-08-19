import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";

export function ProjectsShowcase() {
  const phase1Projects = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio showcasing skills and projects",
      tech: ["React", "CSS", "Responsive Design"],
      status: "Hosted Online"
    },
    {
      title: "To-do App",
      description: "Interactive task management application",
      tech: ["React", "JavaScript", "Local Storage"],
      status: "React-based"
    },
    {
      title: "Blog with Authentication",
      description: "Full-stack blog platform with user authentication",
      tech: ["Node.js", "Express", "MongoDB", "JWT"],
      status: "Fullstack"
    },
    {
      title: "E-commerce Site",
      description: "Complete booking/e-commerce platform with CRUD operations",
      tech: ["React", "Node.js", "MongoDB", "REST APIs"],
      status: "CRUD & APIs"
    }
  ];

  const phase2Projects = [
    {
      title: "Student Grade Predictor",
      description: "ML model to predict student performance based on various factors",
      tech: ["Python", "Scikit-learn", "Pandas"],
      status: "Core Track",
      phase: "Months 4-6"
    },
    {
      title: "Sentiment Analysis App",
      description: "NLP application for analyzing text sentiment",
      tech: ["Python", "NLTK", "Scikit-learn"],
      status: "Core Track",
      phase: "Months 4-6"
    },
    {
      title: "Market Basket Analyzer",
      description: "Recommendation system for retail analytics",
      tech: ["Python", "Pandas", "Association Rules"],
      status: "Core Track",
      phase: "Months 4-6"
    },
    {
      title: "AI Notes Summarizer Bot",
      description: "PDF input processing with summary generation and quiz creation",
      tech: ["TensorFlow", "NLP", "FastAPI"],
      status: "Advanced Track",
      phase: "Months 7-9"
    },
    {
      title: "AI Resume Ranker",
      description: "Intelligent resume screening and interview coaching system",
      tech: ["Deep Learning", "NLP", "Streamlit"],
      status: "Advanced Track",
      phase: "Months 7-9"
    },
    {
      title: "Real-time Image Classifier",
      description: "Computer vision app with live webcam input processing",
      tech: ["TensorFlow", "Computer Vision", "Gradio"],
      status: "Advanced Track",
      phase: "Months 7-9"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl mb-2">🚀 Project Portfolio</h2>
        <p className="text-muted-foreground">
          A comprehensive collection of projects from both learning phases
        </p>
      </div>

      {/* Phase 1 Projects */}
      <div>
        <h3 className="text-2xl mb-4 flex items-center gap-2">
          🔹 Phase 1: Fullstack Projects
          <Badge variant="outline">Months 1-3</Badge>
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {phase1Projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {project.status}
                  </Badge>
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
                  <Button size="sm" variant="outline" className="text-xs">
                    <Github className="h-3 w-3 mr-1" />
                    Code
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Phase 2 Projects */}
      <div>
        <h3 className="text-2xl mb-4 flex items-center gap-2">
          🔹 Phase 2: AI/ML Projects
          <Badge variant="outline">Months 4-12</Badge>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phase2Projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <div className="flex flex-col gap-1">
                    <Badge variant="secondary" className="text-xs">
                      {project.status}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {project.phase}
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
                  <Button size="sm" variant="outline" className="text-xs">
                    <Github className="h-3 w-3 mr-1" />
                    Code
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}