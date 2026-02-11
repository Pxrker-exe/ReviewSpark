import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const feedbacks = [
  {
    id: "1",
    name: "Alex Johnson",
    initials: "AJ",
    text: "Wait time was way too long today, and the stylist seemed rushed.",
    rating: 2,
    date: "2 hours ago",
  },
  {
    id: "2",
    name: "Sarah Miller",
    initials: "SM",
    text: "Found the pricing a bit confusing compared to what was online.",
    rating: 3,
    date: "5 hours ago",
  },
  {
    id: "3",
    name: "Mike Ross",
    initials: "MR",
    text: "The music was too loud to even talk during the appointment.",
    rating: 1,
    date: "Yesterday",
  },
];

export function RecentFeedback() {
  return (
    <div className="space-y-6">
      {feedbacks.map((item) => (
        <Link 
          key={item.id} 
          href={`/dashboard/feedback/${item.id}`}
          className="flex items-start gap-4 p-3 rounded-xl hover:bg-accent/50 transition-colors group"
        >
          <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
              {item.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{item.name}</span>
              <span className="text-[10px] text-muted-foreground">{item.date}</span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-1">{item.text}</p>
            <div className="flex items-center gap-2 mt-1">
               <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-[10px] ${i < item.rating ? 'text-amber-400' : 'text-slate-200'}`}>★</span>
                  ))}
               </div>
               <Badge variant="outline" className="text-[10px] h-4 py-0 px-1.5 bg-background">Private</Badge>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary mt-1" />
        </Link>
      ))}
      <Link href="/dashboard/feedback" className="block text-center text-xs font-medium text-primary hover:underline mt-4">
        View all feedback
      </Link>
    </div>
  );
}