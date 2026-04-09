import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Bot, SearchCheck, Zap, SlidersHorizontal, UserCheck, ShieldCheck } from 'lucide-react';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path
      fill="#fbc02d"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#e53935"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4caf50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    />
    <path
      fill="#1565c0"
      d="M43.611,20.083L43.595,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.012,35.83,44,30.138,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);

const features = [
  {
    icon: <SearchCheck className="h-8 w-8 icon-glow" />,
    title: 'Smart Task Understanding',
    description: 'AuraLens reads your prompt and understands what you’re trying to do — whether it’s creative writing, research, coding, summarizing, or something else.',
  },
  {
    icon: <Bot className="h-8 w-8 icon-glow" />,
    title: 'Best AI Recommendation',
    description: 'Based on your task, AuraLens suggests the AI model that’s most suitable and explains why it’s a good choice.',
  },
  {
    icon: <SlidersHorizontal className="h-8 w-8 icon-glow" />,
    title: 'Alternative AI Options',
    description: 'See other AI models that could also work for your task, so you can compare and choose what fits you best.',
  },
   {
    icon: <Zap className="h-8 w-8 icon-glow" />,
    title: 'Fast & Lightweight',
    description: 'Get recommendations instantly without running multiple AI models or waiting for long comparisons.',
  },
  {
    icon: <UserCheck className="h-8 w-8 icon-glow" />,
    title: 'Works Across Use Cases',
    description: 'Helpful for creators, students, developers, researchers, and anyone using AI regularly.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 icon-glow" />,
    title: 'Simple & Private',
    description: 'Your prompts are used only to understand the task and generate recommendations.',
  },
];

export default function HomePage() {
  return (
    <div className="relative isolate flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center overflow-hidden bg-background dark:bg-particle-animation">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background"></div>
      <div className="pointer-events-none absolute inset-0 -z-10"></div>
      
      <div className="w-full max-w-5xl px-4 py-16">
        <div className="text-center space-y-6 animate-in fade-in-50 duration-1000">
          <div className="inline-flex items-center justify-center gap-3">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
              AuraLens
            </h1>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto !mt-4">
            Helping you choose the right AI for any task, instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="group relative bg-transparent hover:bg-transparent p-0 shadow-none">
              <Link href="/app" className="relative w-full h-full flex items-center justify-center text-foreground/80 hover:text-foreground font-semibold px-8 py-2 bg-transparent">
                <div className="absolute inset-0 rounded-md border-2 border-transparent group-hover:bg-transparent" style={{
                  background: "linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent))) padding-box, linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent))) border-box",
                  backgroundClip: "padding-box, border-box",
                  backgroundOrigin: "padding-box, border-box",
                  border: "2px solid transparent",
                }}>
                  <div className="w-full h-full rounded-md" style={{
                    backgroundColor: "hsl(var(--background))",
                    opacity: 1,
                    transition: "opacity 0.2s"
                  }}></div>
                </div>
                 <div className="relative flex items-center">
                  <GoogleIcon className="mr-2 h-5 w-5" />
                  Continue with Google
                </div>
              </Link>
            </Button>
            <Button asChild size="lg" className="group relative bg-transparent hover:bg-transparent p-0 shadow-none">
              <Link href="/app" className="relative w-full h-full flex items-center justify-center text-foreground/80 hover:text-foreground font-semibold px-8 py-2 bg-transparent">
                 <div className="absolute inset-0 rounded-md border-2 border-transparent group-hover:bg-transparent" style={{
                  background: "linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent))) padding-box, linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent))) border-box",
                  backgroundClip: "padding-box, border-box",
                  backgroundOrigin: "padding-box, border-box",
                  border: "2px solid transparent",
                }}>
                  <div className="w-full h-full rounded-md" style={{
                    backgroundColor: "hsl(var(--background))",
                    opacity: 1,
                    transition: "opacity 0.2s"
                  }}></div>
                </div>
                <div className="relative">Try the Demo</div>
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-24 space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-glow">
              Features Built for You
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              AuraLens helps you choose the right AI for the job — quickly and confidently.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-card/50 border rounded-lg shadow-sm"
              >
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-glow">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
            <p className="text-sm text-muted-foreground">
              Contact / Support: <a href="mailto:kartikkeya.sharma@bscdsaih.christuniversity.in" className="underline hover:text-primary">kartikkeya.sharma@bscdsaih.christuniversity.in</a>
            </p>
        </div>
      </div>
    </div>
  );
}
