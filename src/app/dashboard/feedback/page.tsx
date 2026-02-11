"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  MessageSquare, 
  Sparkles, 
  ArrowRight,
  Star
} from "lucide-react";
import { FeedbackDetail } from "@/components/reviews/feedback-detail";

const allFeedbacks = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex@example.com",
    text: "Wait time was way too long today, and the stylist seemed rushed and didn't really listen to what I wanted for my fade. Ended up with something much shorter than I liked.",
    rating: 2,
    date: "Oct 24, 2023",
    status: "new"
  },
  {
    id: "2",
    name: "Sarah Miller",
    email: "sarah.m@gmail.com",
    text: "Found the pricing a bit confusing compared to what was online. I was charged for a premium cut when I just had a regular trim.",
    rating: 3,
    date: "Oct 23, 2023",
    status: "replied"
  },
  {
    id: "3",
    name: "Mike Ross",
    email: "mike.r@corp.com",
    text: "The music was too loud to even talk during the appointment. It made the whole experience stressful instead of relaxing.",
    rating: 1,
    date: "Oct 22, 2023",
    status: "new"
  },
];

export default function FeedbackPage() {
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Private Feedback</h1>
          <p className="text-muted-foreground mt-1">Review and manage feedback collected from smart links.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search feedback..." className="pl-9 rounded-xl" />
            </div>
            <Button variant="outline" size="icon" className="rounded-xl">
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {allFeedbacks.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedFeedback(item)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  selectedFeedback?.id === item.id 
                  ? 'bg-primary/5 border-primary shadow-sm' 
                  : 'bg-white hover:bg-accent/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-bold">
                        {item.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">{item.name}</span>
                  </div>
                  <Badge 
                    variant={item.status === 'new' ? 'default' : 'secondary'}
                    className={item.status === 'new' ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {item.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {item.text}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`h-3 w-3 ${s <= item.rating ? 'text-amber-400 fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{item.date}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          {selectedFeedback ? (
            <FeedbackDetail feedback={selectedFeedback} />
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-center p-8 bg-accent/20 border-dashed border-2 rounded-3xl">
              <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-muted-foreground">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold">No feedback selected</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Select a feedback item from the list to view details and generate AI responses.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}