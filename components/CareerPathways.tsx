import { Brain, Briefcase, Code, GraduationCap, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function CareerPathways() {
  const pathways = [
    {
      track: "Fullstack",
      icon: <Code className="h-6 w-6" />,
      color: "blue",
      roles: ["Frontend Dev", "Web App Dev", "React Dev"],
      description: "Focus on building modern web applications with React and Node.js"
    },
    {
      track: "AI/ML",
      icon: <Brain className="h-6 w-6" />,
      color: "purple",
      roles: ["Data Analyst", "ML Engineer (Junior)", "AI Intern"],
      description: "Specialize in machine learning, data analysis, and AI model development"
    },
    {
      track: "Combined",
      icon: <Zap className="h-6 w-6" />,
      color: "green",
      roles: ["AI Product Developer", "EdTech/Startup Tech Lead", "Freelance App Developer"],
      description: "Leverage both skillsets to build AI-powered web applications"
    },
    {
      track: "Teaching",
      icon: <GraduationCap className="h-6 w-6" />,
      color: "orange",
      roles: ["AI/ML/Fullstack Instructor", "Mentor", "YouTube Educator"],
      description: "Share knowledge and teach others while continuing to develop skills"
    }
  ];

  const getColorClasses = (color: string) => {
    const classes = {
      blue: {
        border: "border-l-blue-500",
        bg: "bg-blue-50/50 dark:bg-blue-950/20",
        iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400"
      },
      purple: {
        border: "border-l-purple-500",
        bg: "bg-purple-50/50 dark:bg-purple-950/20",
        iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400"
      },
      green: {
        border: "border-l-green-500",
        bg: "bg-green-50/50 dark:bg-green-950/20",
        iconBg: "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400"
      },
      orange: {
        border: "border-l-orange-500",
        bg: "bg-orange-50/50 dark:bg-orange-950/20",
        iconBg: "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400"
      }
    };
    return classes[color as keyof typeof classes];
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl mb-2">💼 Career Pathways for Liba Sherin</h2>
        <p className="text-muted-foreground">
          Multiple career trajectories available based on acquired skills and interests
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {pathways.map((pathway, index) => {
          const colorClasses = getColorClasses(pathway.color);

          const cardClass = pathway.color === 'blue' ? 'pathway-card-blue' :
            pathway.color === 'purple' ? 'pathway-card-purple' :
              pathway.color === 'green' ? 'pathway-card-green' : 'pathway-card-orange';

          return (
            <div key={index} className={cardClass}>
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${colorClasses.iconBg}`}>
                    {pathway.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{pathway.track}</h3>
                    <p className="text-sm text-gray-600">
                      {pathway.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Available Roles:</h4>
                  <div className="flex flex-wrap gap-2">
                    {pathway.roles.map((role, roleIndex) => (
                      <span key={roleIndex} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-accent/10 border-2 border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Recommended Next Steps
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-2">Short-term (Next 3 months)</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Complete Scrimba fullstack projects</li>
                <li>• Build and deploy portfolio website</li>
                <li>• Start networking in tech communities</li>
                <li>• Begin documenting learning journey</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2">Long-term (6-12 months)</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Complete AI/ML program with strong projects</li>
                <li>• Apply for internships and junior roles</li>
                <li>• Consider contributing to open source</li>
                <li>• Explore teaching/mentoring opportunities</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}