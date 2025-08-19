import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowRight, Code, Database, Globe, GitBranch, Server } from "lucide-react";

export function SkillsGrid() {
  const integrations = [
    {
      fullstackSkill: "React + JS Frontend",
      benefit: "Build intuitive UIs for ML apps (chatbots, visualizers)",
      icon: <Code className="h-4 w-4" />
    },
    {
      fullstackSkill: "Node.js + Express",
      benefit: "Serve ML models as APIs",
      icon: <Server className="h-4 w-4" />
    },
    {
      fullstackSkill: "MongoDB",
      benefit: "Store user inputs, results, feedback for ML loops",
      icon: <Database className="h-4 w-4" />
    },
    {
      fullstackSkill: "Git + GitHub",
      benefit: "Showcase both web and ML projects cleanly",
      icon: <GitBranch className="h-4 w-4" />
    },
    {
      fullstackSkill: "Deployment Tools",
      benefit: "Publish ML apps for real-world use cases",
      icon: <Globe className="h-4 w-4" />
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl mb-2">🧩 Integration: Fullstack + AI/ML</h2>
        <p className="text-muted-foreground">
          Liba's Scrimba fullstack skills will directly enhance her AI/ML workflow
        </p>
      </div>

      <div className="grid gap-4">
        {integrations.map((integration, index) => (
          <Card key={index} className="border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  {integration.icon}
                  <span className="truncate">{integration.fullstackSkill}</span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <span className="text-sm text-muted-foreground">
                    {integration.benefit}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20">
        <CardHeader>
          <CardTitle>📈 Final Outcome After 12 Months</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-3">🚀 Profile</h4>
              <ul className="space-y-2 text-sm">
                <li>• Fullstack Web Developer + AI/ML Engineer</li>
                <li>• Capable of building and deploying real AI-powered web apps</li>
                <li>• Experience in working end-to-end: UI → Backend → AI Model → Deployment</li>
                <li>• Strong GitHub + Resume Portfolio</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3">Ready for:</h4>
              <div className="space-y-2">
                <Badge variant="outline">Junior/Mid Developer roles</Badge>
                <Badge variant="outline">Data Analyst / AI Product roles</Badge>
                <Badge variant="outline">Freelance + teaching opportunities</Badge>
                <Badge variant="outline">Unix² internships or core team projects</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}