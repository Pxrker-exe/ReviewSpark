"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Star, Send, ChevronRight, CheckCircle2 } from "lucide-react";
import { useParams } from "next/navigation";

export default function PublicReviewPage() {
  const params = useParams();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [step, setStep] = useState(1); // 1: Rating, 2: Feedback/Success
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRatingSubmit = (val: number) => {
    setRating(val);
    if (val === 5) {
      // Direct redirect for 5 stars in a real app
      // For demo, we show a redirection screen
      setStep(2);
    } else {
      setStep(2);
    }
  };

  const handleFeedbackSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setStep(3);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-6">
      <Card className="max-w-md w-full border-none shadow-2xl rounded-3xl overflow-hidden animate-in fade-in zoom-in duration-500">
        <div className="h-24 bg-primary flex items-center justify-center relative">
          <div className="absolute -bottom-10 h-20 w-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border-4 border-[#F3F4F6]">
            <Star className="h-10 w-10 text-primary fill-current" />
          </div>
        </div>
        
        <CardHeader className="pt-16 pb-4 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            Jane's Barber Shop
          </CardTitle>
          <CardDescription className="text-base">
            {step === 1 && "How was your experience today?"}
            {step === 2 && (rating === 5 ? "That's amazing! We'd love a review." : "We're sorry to hear that. Tell us more.")}
            {step === 3 && "Thank you for your feedback!"}
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-10 px-8">
          {step === 1 && (
            <div className="flex justify-center gap-2 py-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => handleRatingSubmit(star)}
                  className="transition-transform active:scale-95"
                >
                  <Star 
                    className={`h-10 w-10 lg:h-12 lg:w-12 transition-colors ${
                      (hoveredRating || rating) >= star 
                      ? 'text-primary fill-current' 
                      : 'text-muted-foreground/30'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {step === 2 && rating === 5 && (
            <div className="text-center space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <p className="text-muted-foreground text-sm">
                Since you had a 5-star experience, would you mind sharing it on Google? It helps our small business a lot!
              </p>
              <Button 
                size="lg" 
                className="w-full h-14 text-lg font-bold rounded-2xl group shadow-lg"
                asChild
              >
                <a href="https://google.com" target="_blank">
                  Continue to Google
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <button onClick={() => setStep(1)} className="text-sm text-muted-foreground hover:underline">
                Change Rating
              </button>
            </div>
          )}

          {step === 2 && rating < 5 && (
            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
              <Textarea 
                placeholder="What could we have done better?"
                className="min-h-[140px] rounded-2xl border-2 focus-visible:ring-primary/20 resize-none p-4"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
              <Button 
                size="lg" 
                className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg"
                disabled={isSubmitting || !feedback}
                onClick={handleFeedbackSubmit}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </div>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Send Feedback
                  </>
                )}
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8 animate-in zoom-in duration-500">
              <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </div>
              <p className="text-muted-foreground mb-8">
                Your feedback has been sent directly to the owner. We appreciate your honesty and will use it to improve.
              </p>
              <Button 
                variant="outline" 
                className="rounded-xl px-8"
                onClick={() => {
                  setStep(1);
                  setRating(0);
                  setFeedback("");
                }}
              >
                Close
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}