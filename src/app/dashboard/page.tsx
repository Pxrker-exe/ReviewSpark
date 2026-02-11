import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Star, MessageSquare, TrendingUp, Users, Link as LinkIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { RecentFeedback } from "@/components/dashboard/recent-feedback";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Jane!</h1>
          <p className="text-muted-foreground mt-1">Your review performance is up by 12% this month.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/dashboard/links">
              <LinkIcon className="mr-2 h-4 w-4" />
              Manage Links
            </Link>
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Star className="mr-2 h-4 w-4 fill-current" />
            New Review Flow
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Google Reviews" 
          value="128" 
          trend="+14" 
          isPositive={true}
          icon={Star} 
        />
        <StatsCard 
          title="Avg. Rating" 
          value="4.9" 
          trend="+0.2" 
          isPositive={true}
          icon={TrendingUp} 
        />
        <StatsCard 
          title="Private Feedback" 
          value="12" 
          trend="-2" 
          isPositive={true}
          icon={MessageSquare} 
        />
        <StatsCard 
          title="Active Reminders" 
          value="45" 
          trend="+8" 
          isPositive={true}
          icon={Users} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Review Growth</CardTitle>
            <CardDescription>Visualizing your Google Review growth over the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <OverviewChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Private Feedback</CardTitle>
            <CardDescription>Feedback collected from unhappy customers.</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentFeedback />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({ title, value, trend, isPositive, icon: Icon }: any) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="p-2 bg-accent/50 rounded-lg">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-1 mt-1 text-xs font-medium">
          {isPositive ? (
            <span className="text-emerald-600 flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-0.5" />
              {trend}
            </span>
          ) : (
            <span className="text-rose-600 flex items-center">
              <ArrowDownRight className="h-3 w-3 mr-0.5" />
              {trend}
            </span>
          )}
          <span className="text-muted-foreground">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
}