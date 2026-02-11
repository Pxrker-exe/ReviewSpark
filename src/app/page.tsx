import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, ShieldCheck, Zap, ArrowRight, MessageSquare } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between border-b bg-white sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Star className="h-6 w-6 text-primary-foreground fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight">ReviewSpark</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="/dashboard" className="text-primary hover:underline">Sign In</Link>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-white to-accent/20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto">
              Get More <span className="text-primary">5-Star Reviews</span> Automatically.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Stop losing customers to bad feedback. ReviewSpark helps you funnel happy customers to Google and private feedback to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full group" asChild>
                <Link href="/dashboard">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground">No credit card required</p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything You Need to Grow</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Simple tools that make a massive difference for your local business.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="p-8 rounded-2xl bg-accent/30 border border-primary/10">
                <div className="h-12 w-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Custom Smart Links</h3>
                <p className="text-muted-foreground">A unique QR-ready link for your shop that smartly routes customers based on their experience.</p>
              </div>
              <div className="p-8 rounded-2xl bg-accent/30 border border-primary/10">
                <div className="h-12 w-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Filter Negative Feedback</h3>
                <p className="text-muted-foreground">Capture 1-3 star ratings privately before they ever hit Google, protecting your public reputation.</p>
              </div>
              <div className="p-8 rounded-2xl bg-accent/30 border border-primary/10">
                <div className="h-12 w-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">AI Sentiment Analysis</h3>
                <p className="text-muted-foreground">Our GenAI summarizes poor reviews and suggests professional responses for you to send back instantly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-background">
          <div className="container mx-auto px-6 text-center">
             <h2 className="text-3xl font-bold mb-12">Fair & Simple Pricing</h2>
             <div className="max-w-md mx-auto bg-white rounded-3xl border shadow-xl overflow-hidden">
                <div className="p-8 bg-primary text-primary-foreground">
                  <h3 className="text-2xl font-bold mb-2">Pro Business</h3>
                  <div className="text-5xl font-extrabold mb-4">$29<span className="text-xl font-normal opacity-80">/mo</span></div>
                  <p className="text-sm opacity-90">Everything you need to master your reviews.</p>
                </div>
                <div className="p-8 text-left space-y-4">
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-primary fill-current" />
                    <span>Unlimited Review Links</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-primary fill-current" />
                    <span>AI-Powered Feedback Analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-primary fill-current" />
                    <span>Google Review Redirection</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-primary fill-current" />
                    <span>Weekly Performance Reports</span>
                  </div>
                  <Button className="w-full h-12 text-lg font-semibold mt-4" asChild>
                    <Link href="/dashboard">Get Started Now</Link>
                  </Button>
                </div>
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12 px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-muted-foreground text-sm">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <Star className="h-5 w-5 text-primary fill-current" />
            ReviewSpark
          </div>
          <div className="flex gap-8">
            <Link href="#">Terms</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">Support</Link>
          </div>
          <div>© 2024 ReviewSpark. Built for small businesses.</div>
        </div>
      </footer>
    </div>
  );
}