import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

export function MonthlyRoadmap() {
  const roadmapData = [
    { months: "1–3", track: "Scrimba", focus: "Fullstack Projects & Portfolio", color: "blue", progress: 25 },
    { months: "4–5", track: "Unix² Core", focus: "ML with Python, Data Analysis, Pandas, Viz", color: "purple", progress: 40 },
    { months: "6", track: "Unix² Core", focus: "ML Projects + GitHub", color: "purple", progress: 50 },
    { months: "7–8", track: "Unix² Advanced", focus: "Deep Learning, NLP, Computer Vision", color: "purple", progress: 75 },
    { months: "9", track: "Unix² Advanced", focus: "Deployments, Real-World ML Product", color: "purple", progress: 85 },
    { months: "10–12", track: "Unix² Project", focus: "Capstone Projects, Internship Readiness", color: "green", progress: 100 }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl mb-2">🧭 Monthly Roadmap</h2>
        <p className="text-muted-foreground">
          Detailed timeline showing progression through both learning tracks
        </p>
      </div>

      <div className="space-y-4">
        {roadmapData.map((item, index) => {
          const isActive = index <= 1; // First two items are "active"
          const borderColor = item.color === 'blue' ? 'border-l-blue-500' : 
                            item.color === 'purple' ? 'border-l-purple-500' : 'border-l-green-500';
          const bgColor = item.color === 'blue' ? 'bg-blue-50/50 dark:bg-blue-950/20' : 
                         item.color === 'purple' ? 'bg-purple-50/50 dark:bg-purple-950/20' : 
                         'bg-green-50/50 dark:bg-green-950/20';

          return (
            <Card 
              key={index} 
              className={`border-l-4 ${borderColor} ${bgColor} ${isActive ? 'ring-2 ring-primary/20' : ''}`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Badge variant={isActive ? "default" : "secondary"} className="text-sm px-3 py-1">
                      Month {item.months}
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      {item.track}
                    </Badge>
                    {isActive && (
                      <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                        Current
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.progress}% Complete
                  </div>
                </div>
                
                <h4 className="mb-3">{item.focus}</h4>
                
                <Progress value={item.progress} className="h-2" />
                
                <div className="mt-4 flex justify-between text-sm text-muted-foreground">
                  <span>Progress</span>
                  <span>{item.progress}%</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border-2 border-dashed border-green-300">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl mb-2">🎯 Success Milestones</h3>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="space-y-2">
              <h4>Month 3</h4>
              <p className="text-sm text-muted-foreground">Fullstack Portfolio Ready</p>
            </div>
            <div className="space-y-2">
              <h4>Month 6</h4>
              <p className="text-sm text-muted-foreground">ML Fundamentals Mastered</p>
            </div>
            <div className="space-y-2">
              <h4>Month 12</h4>
              <p className="text-sm text-muted-foreground">Job-Ready AI/ML Developer</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}