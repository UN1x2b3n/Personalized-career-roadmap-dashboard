import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ReactNode } from "react";

interface PhaseCardProps {
  phase: string;
  title: string;
  duration: string;
  focus: string;
  icon: ReactNode;
  color: "blue" | "purple";
}

export function PhaseCard({ phase, title, duration, focus, icon, color }: PhaseCardProps) {
  const colorClasses = {
    blue: "border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20",
    purple: "border-l-purple-500 bg-purple-50/50 dark:bg-purple-950/20"
  };

  return (
    <Card className={`border-l-4 ${colorClasses[color]}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${color === 'blue' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400' : 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400'}`}>
              {icon}
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                🔹 Phase {phase}
                <Badge variant="outline">{duration}</Badge>
              </CardTitle>
              <h3 className="text-lg mt-1">{title}</h3>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-6">{focus}</p>
        
        {phase === "1" ? (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3">🔧 Skills & Tools</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {[
                  "HTML, CSS, JavaScript",
                  "React.js",
                  "Responsive Design",
                  "Git & GitHub",
                  "Node.js & Express",
                  "MongoDB",
                  "REST APIs",
                  "Authentication",
                  "Deployment"
                ].map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3">🧱 Projects</h4>
              <ul className="space-y-2 text-sm">
                <li>• Portfolio website (hosted online)</li>
                <li>• To-do App (React)</li>
                <li>• Blog with login/authentication (Fullstack)</li>
                <li>• E-commerce or booking site (CRUD & APIs)</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3">📤 Outcome</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• A solid fullstack portfolio on GitHub</li>
                <li>• Real deployable web apps</li>
                <li>• Strong foundation in modern frontend & backend tools</li>
                <li>• Ready to freelance, teach, or work on startup ideas</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3">📍 Core Track (Months 4–6)</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    "Python for AI/ML",
                    "Pandas, NumPy",
                    "Matplotlib, Seaborn",
                    "Scikit-learn"
                  ].map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div>
                  <h5 className="text-sm">Projects:</h5>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Student Grade Predictor</li>
                    <li>• Sentiment Analysis App</li>
                    <li>• Market Basket Analyzer</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3">📍 Advanced Track (Months 7–9)</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    "Deep Learning (TensorFlow/Keras)",
                    "NLP with HuggingFace",
                    "Computer Vision",
                    "Model Deployment",
                    "FastAPI, Gradio, Streamlit"
                  ].map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div>
                  <h5 className="text-sm">🧠 Projects:</h5>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• AI-Powered Notes Summarizer Bot</li>
                    <li>• AI Resume Ranker or Interview Coach</li>
                    <li>• Image Classifier with real-time webcam</li>
                    <li>• Deployable ML APIs for student apps</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}