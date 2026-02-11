"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Copy, Send, Mail, Star, Loader2, Quote } from "lucide-react";
import { summarizeNegativeFeedbackAndSuggestResponse } from "@/ai/flows/summarize-negative-feedback";
import { useToast } from "@/hooks/use-toast";

interface FeedbackDetailProps {
  feedback: {
    id: string;
    name: string;
    email: string;
    text: string;
    rating: number;
    date: string;
  }
}

export function FeedbackDetail({ feedback }: FeedbackDetailProps) {
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const analyzeFeedback = async () => {
    setIsAnalyzing(true);
    try {
      const result = await summarizeNegativeFeedbackAndSuggestResponse({
        feedbackText: feedback.text
      });
      setAnalysis(result);
    } catch (error) {
      toast({
        title: "AI Analysis Failed",
        description: "We couldn't analyze the feedback at this time.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Response copied to clipboard."
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <Card className="rounded-3xl border-none shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold">
                {feedback.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl">{feedback.name}</CardTitle>
              <CardDescription>{feedback.email}</CardDescription>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-4 w-4 ${s <= feedback.rating ? 'text-amber-400 fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">• {feedback.date}</span>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="rounded-xl">
            <Mail className="mr-2 h-4 w-4" />
            Reply Directly
          </Button>
        </CardHeader>
        <CardContent>
          <div className="relative p-6 bg-accent/20 rounded-2xl border italic text-muted-foreground leading-relaxed">
            <Quote className="absolute -top-3 -left-2 h-8 w-8 text-primary/10 fill-current" />
            "{feedback.text}"
          </div>
        </CardContent>
      </Card>

      {!analysis && !isAnalyzing && (
        <Button 
          onClick={analyzeFeedback} 
          className="w-full h-14 bg-gradient-to-r from-primary to-primary/80 hover:scale-[1.01] transition-transform text-lg font-bold rounded-2xl shadow-lg"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Generate AI Response Ideas
        </Button>
      )}

      {isAnalyzing && (
        <Card className="rounded-3xl border-dashed border-2 animate-pulse">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
            <p className="text-sm font-semibold">Analyzing sentiment and drafting responses...</p>
          </CardContent>
        </Card>
      )}

      {analysis && (
        <div className="space-y-6 animate-in zoom-in-95 duration-500">
          <Card className="rounded-3xl bg-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Sparkles className="h-5 w-5" />
                AI Sentiment Summary
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium leading-relaxed">
                {analysis.summary}
              </p>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h4 className="text-sm font-bold flex items-center gap-2">
              Suggested Responses
              <Badge variant="secondary" className="text-[10px] font-normal uppercase tracking-wider">Powered by Gemini</Badge>
            </h4>
            {analysis.suggestedResponses.map((res: string, idx: number) => (
              <Card key={idx} className="rounded-2xl border hover:border-primary transition-colors group">
                <CardContent className="p-4 flex flex-col gap-3">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {res}
                  </p>
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="rounded-lg h-8 text-[11px]"
                      onClick={() => copyToClipboard(res)}
                    >
                      <Copy className="mr-1.5 h-3.5 w-3.5" />
                      Copy
                    </Button>
                    <Button 
                      size="sm" 
                      className="rounded-lg h-8 text-[11px]"
                    >
                      <Send className="mr-1.5 h-3.5 w-3.5" />
                      Use this
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}