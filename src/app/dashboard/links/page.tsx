import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Copy, Plus, ExternalLink, QrCode, MoreVertical, Star } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ReviewLinksPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Review Links</h1>
          <p className="text-muted-foreground mt-1">Generate and manage your smart review collection links.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Create New Link
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Links</CardTitle>
          <CardDescription>Links currently tracking and routing customer reviews.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Label</TableHead>
                <TableHead>Short Link</TableHead>
                <TableHead>Scans/Clicks</TableHead>
                <TableHead>Conversion</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <LinkTableRow 
                label="Front Desk QR" 
                slug="janes-barber-main" 
                clicks={452} 
                conv="12.4%" 
                status="Active" 
              />
              <LinkTableRow 
                label="Email Signature" 
                slug="janes-barber-email" 
                clicks={89} 
                conv="8.1%" 
                status="Active" 
              />
              <LinkTableRow 
                label="Post-Visit SMS" 
                slug="janes-barber-sms" 
                clicks={1204} 
                conv="18.9%" 
                status="Active" 
              />
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Global Routing Settings</CardTitle>
            <CardDescription>Define how users are redirected based on rating.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Google Review Page URL</label>
              <div className="flex gap-2">
                <Input defaultValue="https://g.page/r/CZ9u-JaneBarberShop/review" />
                <Button variant="outline" size="icon"><ExternalLink className="h-4 w-4" /></Button>
              </div>
              <p className="text-xs text-muted-foreground">This is where 5-star raters will be sent.</p>
            </div>
            <div className="pt-4 border-t space-y-3">
              <h4 className="text-sm font-semibold">Rating Redirection Logic</h4>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-accent/20">
                <div className="flex items-center gap-2">
                  <Badge className="bg-emerald-500">5 Stars</Badge>
                  <span className="text-sm">Redirect to Google</span>
                </div>
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-accent/20">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">1-4 Stars</Badge>
                  <span className="text-sm">Private Feedback Form</span>
                </div>
                <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-center items-center p-8 bg-primary/5 border-dashed border-2 border-primary/20">
          <div className="bg-white p-4 rounded-2xl shadow-lg mb-6">
            <QrCode className="h-32 w-32 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Ready to Print?</h3>
          <p className="text-sm text-muted-foreground text-center mb-6 max-w-xs">
            Download your high-resolution QR codes to place at your checkout, on business cards, or mirrors.
          </p>
          <div className="flex gap-2">
            <Button className="font-semibold">Download SVG</Button>
            <Button variant="outline" className="font-semibold">Get PNG</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function LinkTableRow({ label, slug, clicks, conv, status }: any) {
  return (
    <TableRow>
      <TableCell className="font-medium">{label}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2 font-mono text-xs text-primary">
          reviewspark.com/r/{slug}
          <button className="hover:text-primary/70 transition-colors"><Copy className="h-3 w-3" /></button>
        </div>
      </TableCell>
      <TableCell>{clicks}</TableCell>
      <TableCell>{conv}</TableCell>
      <TableCell>
        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">{status}</Badge>
      </TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}