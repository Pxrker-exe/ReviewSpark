import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Star, ShieldCheck, CreditCard, User, Building2, Bell } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account, business profile, and billing.</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-white p-1 rounded-xl border">
          <TabsTrigger value="general" className="rounded-lg flex gap-2">
            <Building2 className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-lg flex gap-2">
            <CreditCard className="h-4 w-4" />
            Billing & Plan
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg flex gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="rounded-2xl border-none shadow-sm">
            <CardHeader>
              <CardTitle>Business Profile</CardTitle>
              <CardDescription>This information will be shown on your review pages.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input defaultValue="Jane's Barber Shop" />
                </div>
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input defaultValue="jane@barbershop.com" />
                </div>
                <div className="space-y-2">
                  <Label>Website URL</Label>
                  <Input defaultValue="https://janesbarbershop.com" />
                </div>
                <div className="space-y-2">
                  <Label>Google Places ID</Label>
                  <Input defaultValue="ChIJ79u-JaneBarberShopExample" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Business Description</Label>
                <Input defaultValue="The best fades in South Africa. Professional service since 2015." />
              </div>
              <Button className="font-semibold bg-primary">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="rounded-2xl border-none shadow-sm overflow-hidden">
             <div className="p-8 bg-primary text-primary-foreground flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <Badge className="mb-2 bg-white/20 text-white hover:bg-white/30 border-none uppercase tracking-widest text-[10px]">Current Plan</Badge>
                  <h3 className="text-3xl font-bold">ReviewSpark Pro</h3>
                  <p className="opacity-80">Your subscription renews on Nov 24, 2023.</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-extrabold mb-1">$29<span className="text-lg font-normal opacity-70">/mo</span></div>
                  <Button variant="secondary" className="font-bold">Upgrade Plan</Button>
                </div>
             </div>
             <CardContent className="p-8 space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                   <div className="p-4 rounded-xl border bg-accent/10">
                      <p className="text-xs text-muted-foreground mb-1">Billing Interval</p>
                      <p className="font-bold">Monthly</p>
                   </div>
                   <div className="p-4 rounded-xl border bg-accent/10">
                      <p className="text-xs text-muted-foreground mb-1">Payment Method</p>
                      <p className="font-bold flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Visa ending in 4242
                      </p>
                   </div>
                   <div className="p-4 rounded-xl border bg-accent/10">
                      <p className="text-xs text-muted-foreground mb-1">Status</p>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-500" />
                        <p className="font-bold">Active</p>
                      </div>
                   </div>
                </div>

                <div className="pt-4 space-y-4">
                  <h4 className="font-bold">Recent Invoices</h4>
                  <div className="border rounded-xl divide-y">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-4 flex justify-between items-center hover:bg-accent/5 transition-colors">
                        <div className="flex gap-4 items-center">
                          <div className="h-10 w-10 rounded-lg bg-accent/30 flex items-center justify-center">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">Invoice #RS-{202310 + i}</p>
                            <p className="text-xs text-muted-foreground">Oct {24-i}, 2023</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-bold">$29.00</span>
                          <Button variant="ghost" size="sm">Download</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
             </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
           <Card className="rounded-2xl border-none shadow-sm">
             <CardHeader>
               <CardTitle>Notification Preferences</CardTitle>
               <CardDescription>Stay updated on new feedback and performance reports.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-xl">
                  <div className="space-y-0.5">
                    <p className="font-bold">New Feedback Alerts</p>
                    <p className="text-xs text-muted-foreground">Get an email as soon as a customer leaves private feedback.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 border rounded-xl">
                  <div className="space-y-0.5">
                    <p className="font-bold">Weekly Performance Report</p>
                    <p className="text-xs text-muted-foreground">Every Monday we'll send you a summary of your review growth.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 border rounded-xl">
                  <div className="space-y-0.5">
                    <p className="font-bold">Account Security</p>
                    <p className="text-xs text-muted-foreground">Critical alerts about your subscription and login activity.</p>
                  </div>
                  <Switch defaultChecked disabled />
                </div>
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}