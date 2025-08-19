import { ArrowRight, Code, Database, GitBranch, Globe, Server, Star, Trophy } from "lucide-react";
import { toast } from "sonner";
import { useProgress } from "./ProgressContext";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Progress } from "./ui/progress";

export function InteractiveSkillsGrid() {
  const { progress, masterSkill } = useProgress();

  const fullstackSkills = [
    { id: "html-css-js", name: "HTML, CSS, JavaScript", category: "Frontend", difficulty: "Beginner" },
    { id: "react", name: "React.js", category: "Frontend", difficulty: "Intermediate" },
    { id: "responsive-design", name: "Responsive Design", category: "Frontend", difficulty: "Beginner" },
    { id: "git-github", name: "Git & GitHub", category: "Tools", difficulty: "Beginner" },
    { id: "node-express", name: "Node.js & Express", category: "Backend", difficulty: "Intermediate" },
    { id: "mongodb", name: "MongoDB", category: "Database", difficulty: "Intermediate" },
    { id: "rest-apis", name: "REST APIs", category: "Backend", difficulty: "Intermediate" },
    { id: "authentication", name: "Authentication", category: "Backend", difficulty: "Advanced" },
    { id: "deployment", name: "Deployment", category: "DevOps", difficulty: "Intermediate" }
  ];

  const aimlSkills = [
    { id: "python", name: "Python for AI/ML", category: "Programming", difficulty: "Beginner" },
    { id: "pandas-numpy", name: "Pandas & NumPy", category: "Data Science", difficulty: "Intermediate" },
    { id: "visualization", name: "Matplotlib & Seaborn", category: "Data Science", difficulty: "Beginner" },
    { id: "scikit-learn", name: "Scikit-learn", category: "Machine Learning", difficulty: "Intermediate" },
    { id: "tensorflow", name: "TensorFlow/Keras", category: "Deep Learning", difficulty: "Advanced" },
    { id: "nlp", name: "NLP & HuggingFace", category: "AI/ML", difficulty: "Advanced" },
    { id: "computer-vision", name: "Computer Vision", category: "AI/ML", difficulty: "Advanced" },
    { id: "model-deployment", name: "Model Deployment", category: "MLOps", difficulty: "Advanced" }
  ];

  const integrations = [
    {
      fullstackSkill: "React + JS Frontend",
      benefit: "Build intuitive UIs for ML apps (chatbots, visualizers)",
      icon: <Code className="h-4 w-4" />,
      requiredSkills: ["react", "python"]
    },
    {
      fullstackSkill: "Node.js + Express",
      benefit: "Serve ML models as APIs",
      icon: <Server className="h-4 w-4" />,
      requiredSkills: ["node-express", "model-deployment"]
    },
    {
      fullstackSkill: "MongoDB",
      benefit: "Store user inputs, results, feedback for ML loops",
      icon: <Database className="h-4 w-4" />,
      requiredSkills: ["mongodb", "pandas-numpy"]
    },
    {
      fullstackSkill: "Git + GitHub",
      benefit: "Showcase both web and ML projects cleanly",
      icon: <GitBranch className="h-4 w-4" />,
      requiredSkills: ["git-github"]
    },
    {
      fullstackSkill: "Deployment Tools",
      benefit: "Publish ML apps for real-world use cases",
      icon: <Globe className="h-4 w-4" />,
      requiredSkills: ["deployment", "model-deployment"]
    }
  ];

  const handleMasterSkill = (skillId: string, skillName: string) => {
    masterSkill(skillId);
    toast.success(`🌟 ${skillName} mastered! Keep building your expertise!`);
  };

  const isSkillMastered = (skillId: string) => progress.masteredSkills.includes(skillId);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend': return '🎨';
      case 'Backend': return '⚙️';
      case 'Database': return '🗄️';
      case 'Tools': return '🛠️';
      case 'DevOps': return '🚀';
      case 'Programming': return '💻';
      case 'Data Science': return '📊';
      case 'Machine Learning': return '🤖';
      case 'Deep Learning': return '🧠';
      case 'AI/ML': return '🔬';
      case 'MLOps': return '⚡';
      default: return '📚';
    }
  };

  const fullstackMastered = fullstackSkills.filter(skill => isSkillMastered(skill.id)).length;
  const aimlMastered = aimlSkills.filter(skill => isSkillMastered(skill.id)).length;

  const integrationUnlocked = (integration: any) => {
    return integration.requiredSkills.every((skillId: string) => isSkillMastered(skillId));
  };

  const unlockedIntegrations = integrations.filter(integrationUnlocked).length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl mb-2">🧩 Interactive Skills & Integration</h2>
        <p className="text-muted-foreground">
          Master skills to unlock powerful fullstack + AI/ML combinations
        </p>
      </div>

      {/* Skills Progress Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span>Fullstack Skills</span>
              <Badge variant="outline">{fullstackMastered}/{fullstackSkills.length}</Badge>
            </div>
            <Progress value={(fullstackMastered / fullstackSkills.length) * 100} className="h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span>AI/ML Skills</span>
              <Badge variant="outline">{aimlMastered}/{aimlSkills.length}</Badge>
            </div>
            <Progress value={(aimlMastered / aimlSkills.length) * 100} className="h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span>Integrations Unlocked</span>
              <Badge variant="outline">{unlockedIntegrations}/{integrations.length}</Badge>
            </div>
            <Progress value={(unlockedIntegrations / integrations.length) * 100} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Fullstack Skills */}
      <div>
        <h3 className="text-2xl mb-4">🔧 Fullstack Skills</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fullstackSkills.map((skill) => {
            const mastered = isSkillMastered(skill.id);
            return (
              <Card key={skill.id} className={`hover:shadow-md transition-all duration-300 ${mastered ? 'ring-2 ring-blue-500/20 bg-blue-50/30 dark:bg-blue-950/10' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Checkbox
                      checked={mastered}
                      onCheckedChange={() => {
                        if (!mastered) {
                          handleMasterSkill(skill.id, skill.name);
                        }
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">{getCategoryIcon(skill.category)}</span>
                        <h4 className={mastered ? 'line-through text-muted-foreground' : ''}>{skill.name}</h4>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className="text-xs">{skill.category}</Badge>
                        <Badge className={`text-xs ${getDifficultyColor(skill.difficulty)}`}>
                          {skill.difficulty}
                        </Badge>
                      </div>
                    </div>
                    {mastered && <Star className="h-4 w-4 text-yellow-500" />}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* AI/ML Skills */}
      <div>
        <h3 className="text-2xl mb-4">🤖 AI/ML Skills</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {aimlSkills.map((skill) => {
            const mastered = isSkillMastered(skill.id);
            return (
              <Card key={skill.id} className={`hover:shadow-md transition-all duration-300 ${mastered ? 'ring-2 ring-purple-500/20 bg-purple-50/30 dark:bg-purple-950/10' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Checkbox
                      checked={mastered}
                      onCheckedChange={() => {
                        if (!mastered) {
                          handleMasterSkill(skill.id, skill.name);
                        }
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">{getCategoryIcon(skill.category)}</span>
                        <h4 className={mastered ? 'line-through text-muted-foreground' : ''}>{skill.name}</h4>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className="text-xs">{skill.category}</Badge>
                        <Badge className={`text-xs ${getDifficultyColor(skill.difficulty)}`}>
                          {skill.difficulty}
                        </Badge>
                      </div>
                    </div>
                    {mastered && <Star className="h-4 w-4 text-yellow-500" />}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Skill Integrations */}
      <div>
        <h3 className="text-2xl mb-4">🔗 Skill Integrations</h3>
        <div className="grid gap-4">
          {integrations.map((integration, index) => {
            const unlocked = integrationUnlocked(integration);
            return (
              <Card key={index} className={`border-l-4 transition-all duration-300 ${unlocked ? 'border-l-green-500 bg-green-50/30 dark:bg-green-950/10' : 'border-l-gray-300 opacity-60'}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      {integration.icon}
                      <span className={`truncate ${unlocked ? '' : 'text-muted-foreground'}`}>
                        {integration.fullstackSkill}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <span className={`text-sm ${unlocked ? '' : 'text-muted-foreground'}`}>
                        {integration.benefit}
                      </span>
                    </div>
                    {unlocked && (
                      <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                        <Trophy className="h-4 w-4" />
                        <span className="text-xs">Unlocked!</span>
                      </div>
                    )}
                  </div>
                  {!unlocked && (
                    <div className="mt-3 text-xs text-muted-foreground">
                      Required skills: {integration.requiredSkills.map(skillId => {
                        const skill = [...fullstackSkills, ...aimlSkills].find(s => s.id === skillId);
                        const mastered = isSkillMastered(skillId);
                        return (
                          <Badge key={skillId} variant={mastered ? "default" : "outline"} className="mr-1 text-xs">
                            {mastered ? '✓' : '○'} {skill?.name}
                          </Badge>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Final Outcome */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20">
        <CardHeader>
          <CardTitle>📈 Skill Mastery Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-3">🚀 Current Profile</h4>
              <ul className="space-y-2 text-sm">
                <li className={fullstackMastered >= 6 ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}>
                  {fullstackMastered >= 6 ? '✓' : '○'} Fullstack Web Developer ({fullstackMastered}/9 skills)
                </li>
                <li className={aimlMastered >= 5 ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}>
                  {aimlMastered >= 5 ? '✓' : '○'} AI/ML Engineer ({aimlMastered}/8 skills)
                </li>
                <li className={unlockedIntegrations >= 3 ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}>
                  {unlockedIntegrations >= 3 ? '✓' : '○'} Full-Stack AI Developer ({unlockedIntegrations}/5 integrations)
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3">🎯 Next Milestones</h4>
              <div className="space-y-2">
                {fullstackMastered < 9 && (
                  <Badge variant="outline">Master {9 - fullstackMastered} more fullstack skills</Badge>
                )}
                {aimlMastered < 8 && (
                  <Badge variant="outline">Master {8 - aimlMastered} more AI/ML skills</Badge>
                )}
                {unlockedIntegrations < 5 && (
                  <Badge variant="outline">Unlock {5 - unlockedIntegrations} more integrations</Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}