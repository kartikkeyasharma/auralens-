import type { RecommendSuitableAIOutput } from "@/ai/flows/recommend-suitable-ai";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Bot, Sparkles } from "lucide-react";

type RecommendationDisplayProps = {
  recommendation: RecommendSuitableAIOutput;
};

export function RecommendationDisplay({ recommendation }: RecommendationDisplayProps) {
  const { recommendedModel, explanation, alternativeModels } = recommendation;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <Card className="bg-gradient-to-br from-primary/10 to-card border-primary/20 shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <CardDescription className="text-base">Our Top Recommendation</CardDescription>
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent break-words">
                {recommendedModel}
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground">{explanation}</p>
        </CardContent>
      </Card>

      {alternativeModels && alternativeModels.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            Alternative Suggestions
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {alternativeModels.map((model, index) => (
              <Card key={index} className="transition-colors hover:border-accent/50">
                <CardHeader className="flex-row items-center gap-3 space-y-0">
                  <Bot className="h-6 w-6 text-muted-foreground" />
                  <CardTitle className="text-xl font-semibold">
                    {model}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
