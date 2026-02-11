import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bell, Clock, Mail, MessageSquare, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function RemindersPage() {
  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automated Reminders</h1>
          <p className="text-muted-foreground mt-1">Follow up with customers who haven't left a review yet.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Create Reminder
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <ReminderCard 
            title="Post-Visit SMS"
            type="SMS"
            delay="2 hours after visit"
            active={true}
            message="Hey! Thanks for visiting Jane's Barber Shop today. We'd love to know how your experience was: reviewspark.com/r/janes-barber-main"
          />
          <ReminderCard 
            title="Follow-up Email"
            type="Email"
            delay="24 hours after visit"
            active={true}
            message="Hi there! Just checking in on your recent visit to Jane's Barber Shop. If you have a moment, we'd greatly appreciate a review: reviewspark.com/r/janes-barber-email"
          />
          <ReminderCard 
            title="Weekly Digest"
            type="Email"
            delay="Every Monday"
            active={false}
            message="A summary of your new reviews and feedback from the previous week."
          />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Usage & Quota</CardTitle>
              <CardDescription>Your monthly allowance for automated messages.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>SMS Credits</span>
                  <span className="font-bold">248 / 500</span>
                </div>
                <div className="h-2 w-full bg-accent rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[49%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Email Sends</span>
                  <span className="font-bold">1,240 / 5,000</span>
                </div>
                <div className="h-2 w-full bg-accent rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[24%]" />
                </div>
              </div>
              <Button variant="outline" className="w-full">Top Up Credits</Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-3 text-muted-foreground">
              <p>• Wait at least 1-2 hours after service before sending the first request.</p>
              <p>• Keep SMS messages under 160 characters to avoid using double credits.</p>
              <p>• Personalize the message with your business name.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ReminderCard({ title, type, delay, active, message }: any) {
  return (
    <Card className="rounded-2xl border-none shadow-sm overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <div className="p-6 md:w-3/4 space-y-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${type === 'SMS' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
              {type === 'SMS' ? <MessageSquare className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="font-bold">{title}</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {delay}
              </div>
            </div>
          </div>
          <div className="p-4 bg-accent/30 rounded-xl text-sm border border-dashed">
            {message}
          </div>
        </div>
        <div className="p-6 md:w-1/4 bg-accent/10 border-l flex flex-col justify-between items-center md:items-end gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor={`${title}-switch`} className="text-xs font-medium cursor-pointer">
              {active ? 'Active' : 'Paused'}
            </Label>
            <Switch id={`${title}-switch`} defaultChecked={active} />
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="rounded-lg h-8">Edit</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}