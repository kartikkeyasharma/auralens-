
"use client";

import { useState, useRef } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Loader2, Wand2, Copy, ShieldCheck, ListChecks, TestTube2, Lightbulb, Image as ImageIcon, Music, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getRecommendation, getEnhancedPrompt, getResponseQualityCheck, getImageAnalysis } from "./actions";
import type { RecommendSuitableAIOutput } from "@/ai/flows/recommend-suitable-ai";
import type { CheckResponseQualityOutput } from "@/ai/flows/check-response-quality";
import type { AnalyzeImageOutput } from "@/ai/flows/analyze-image";
import { RecommendationDisplay } from "@/components/recommendation-display";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

const promptSchema = z.object({
  prompt: z.string().min(10, "Please enter a prompt with at least 10 characters.").max(500, "Prompt must be 500 characters or less."),
});
const responseSchema = z.object({
  response: z.string().min(10, "Please enter a response with at least 10 characters.").max(5000, "Response must be 5000 characters or less."),
});
const imageSchema = z.object({
  image: z.any()
    .refine((files) => files?.length === 1, "Image is required.")
    .refine((files) => files?.[0]?.size <= 5000000, `Max file size is 5MB.`)
    .refine(
      (files) => ["image/jpeg", "image/png", "image/webp"].includes(files?.[0]?.type),
      ".jpg, .png, and .webp files are accepted."
    ),
});

type PromptFormValues = z.infer<typeof promptSchema>;
type ResponseFormValues = z.infer<typeof responseSchema>;
type ImageFormValues = z.infer<typeof imageSchema>;

function AiRecommender() {
  const [recommendation, setRecommendation] = useState<RecommendSuitableAIOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<PromptFormValues>({
    resolver: zodResolver(promptSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const onSubmit: SubmitHandler<PromptFormValues> = async (data) => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await getRecommendation(data.prompt);
      setRecommendation(result);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get a recommendation. Please try again later.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">AI Recommendation Engine</CardTitle>
        <CardDescription>Describe your task and we'll suggest the best AI for the job.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Your Task or Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'best AI for coding' or 'best AI for summarizing long research papers'"
                      className="min-h-[120px] resize-none text-base"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isLoading}
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Get Recommendation"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      {recommendation && (
        <CardContent className="pt-4">
            <RecommendationDisplay recommendation={recommendation} />
        </CardContent>
      )}
    </Card>
  );
}

function PromptEnhancer() {
    const [isLoading, setIsLoading] = useState(false);
    const [enhancedPrompt, setEnhancedPrompt] = useState("");
    const { toast } = useToast();

    const form = useForm<PromptFormValues>({
        resolver: zodResolver(promptSchema),
        defaultValues: {
            prompt: "",
        },
    });

    const onSubmit: SubmitHandler<PromptFormValues> = async (data) => {
        setIsLoading(true);
        setEnhancedPrompt("");
        try {
            const result = await getEnhancedPrompt(data.prompt);
            setEnhancedPrompt(result.enhancedPrompt);
        } catch (e) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to enhance the prompt. Please try again.",
            });
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        navigator.clipboard.writeText(enhancedPrompt);
        toast({
            title: "Copied to clipboard!",
            description: "You can now paste the enhanced prompt.",
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-tight">Prompt Enhancer</CardTitle>
                <CardDescription>Improve your prompts to get better results from AI models.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="prompt"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="sr-only">Your Prompt</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter your basic idea here..."
                                            className="min-h-[120px] resize-none text-base"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={isLoading}
                            size="lg"
                            className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
                        >
                            {isLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Wand2 className="mr-2 h-4 w-4" />
                            )}
                            {isLoading ? "Enhancing..." : "Enhance Prompt"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            {enhancedPrompt && (
                 <CardContent className="pt-4">
                    <Card className="bg-muted/50 p-4 relative">
                        <h3 className="font-semibold mb-2">Enhanced Prompt:</h3>
                        <p className="text-muted-foreground pr-10">{enhancedPrompt}</p>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2"
                            onClick={handleCopy}
                        >
                            <Copy className="h-4 w-4" />
                            <span className="sr-only">Copy</span>
                        </Button>
                    </Card>
                </CardContent>
            )}
        </Card>
    );
}

function ResponseChecker() {
    const [isLoading, setIsLoading] = useState(false);
    const [analysis, setAnalysis] = useState<CheckResponseQualityOutput | null>(null);
    const { toast } = useToast();

    const form = useForm<ResponseFormValues>({
        resolver: zodResolver(responseSchema),
        defaultValues: {
            response: "",
        },
    });

    const onSubmit: SubmitHandler<ResponseFormValues> = async (data) => {
        setIsLoading(true);
        setAnalysis(null);
        try {
            const result = await getResponseQualityCheck(data.response);
            setAnalysis(result);
        } catch (e) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to analyze the response. Please try again.",
            });
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-tight">Response Quality & Risk Check</CardTitle>
                <CardDescription>Review and critically evaluate AI-generated responses for potential issues.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="response"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="sr-only">AI-Generated Response</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Paste the AI-generated response here for analysis."
                                            className="min-h-[150px] resize-none text-base"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={isLoading}
                            size="lg"
                            className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
                        >
                            {isLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <ShieldCheck className="mr-2 h-4 w-4" />
                            )}
                            {isLoading ? "Analyzing..." : "Check Response"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            {analysis && (
                <CardContent className="pt-4 space-y-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="flex-row items-center gap-4 py-4">
                                <TestTube2 className="h-5 w-5 text-primary" />
                                <CardTitle className="text-lg">Bias Indicators</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.biasIndicators}</CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex-row items-center gap-4 py-4">
                                <ListChecks className="h-5 w-5 text-primary" />
                                <CardTitle className="text-lg">Errors/Weaknesses</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.errorsAndWeaknesses}</CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex-row items-center gap-4 py-4">
                                <ShieldCheck className="h-5 w-5 text-primary" />
                                <CardTitle className="text-lg">Completeness</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.completenessCheck}</CardContent>
                        </Card>
                    </div>
                    <Card className="bg-primary/5 border-primary/20">
                        <CardHeader className="flex-row items-center gap-4 py-4">
                            <Lightbulb className="h-5 w-5 text-amber-500" />
                            <CardTitle className="text-lg">Guidance & Suggestions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                                {analysis.guidance.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </CardContent>
                    </Card>
                </CardContent>
            )}
        </Card>
    );
}

function ImageAnalyzer() {
    const [isLoading, setIsLoading] = useState(false);
    const [analysis, setAnalysis] = useState<AnalyzeImageOutput | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<ImageFormValues>({
        resolver: zodResolver(imageSchema),
    });

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };
    
    const onSubmit: SubmitHandler<ImageFormValues> = async (data) => {
        setIsLoading(true);
        setAnalysis(null);
        const file = data.image[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
            const imageDataUri = reader.result as string;
            try {
                const result = await getImageAnalysis(imageDataUri);
                setAnalysis(result);
            } catch (e) {
                toast({ variant: "destructive", title: "Error", description: "Failed to analyze the image." });
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        };
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-tight">Image Analyzer</CardTitle>
                <CardDescription>Upload an image to get useful insights and a vibe-matching song.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="image"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                       <Input
                                          type="file"
                                          accept="image/*"
                                          onChange={(e) => {
                                            field.onChange(e.target.files);
                                            handleFileChange(e);
                                          }}
                                          ref={fileInputRef}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {preview && (
                            <div className="mt-4 flex justify-center">
                                <Image src={preview} alt="Preview" width={300} height={200} className="rounded-md object-contain max-h-[300px]" />
                            </div>
                        )}
                        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImageIcon className="mr-2 h-4 w-4" />}
                            {isLoading ? "Analyzing..." : "Analyze Image"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            {analysis && (
                <CardContent className="pt-4 space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader className="py-4"><CardTitle className="text-lg">Overview</CardTitle></CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.imageOverview}</CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="py-4"><CardTitle className="text-lg">Visual Details</CardTitle></CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.keyVisualDetails}</CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="py-4"><CardTitle className="text-lg">Color & Mood</CardTitle></CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.colorAndMood}</CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="py-4"><CardTitle className="text-lg">Use Cases</CardTitle></CardHeader>
                            <CardContent className="text-sm text-muted-foreground">{analysis.possibleUseCases}</CardContent>
                        </Card>
                    </div>
                    <Card className="bg-primary/5 border-primary/20">
                        <CardHeader className="flex-row items-center gap-4 py-4">
                           <Music className="h-5 w-5 text-amber-500" />
                            <CardTitle className="text-lg">Song Suggestion</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <a href={analysis.songYouTubeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                               {analysis.songSuggestion} <LinkIcon className="h-4 w-4" />
                            </a>
                        </CardContent>
                    </Card>
                </CardContent>
            )}
        </Card>
    );
}

export default function AppPage() {
  return (
    <div className="relative isolate min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl py-12 px-4">
        <header className="mb-8">
          <Button variant="ghost" asChild className="-ml-4">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" />Back to Home</Link>
          </Button>
        </header>
        <main>
            <Tabs defaultValue="recommender" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
                    <TabsTrigger value="recommender" className="py-2 px-1 text-xs sm:text-sm">AI Recommender</TabsTrigger>
                    <TabsTrigger value="enhancer" className="py-2 px-1 text-xs sm:text-sm">Prompt Enhancer</TabsTrigger>
                    <TabsTrigger value="risk-check" className="py-2 px-1 text-xs sm:text-sm">Quality Check</TabsTrigger>
                    <TabsTrigger value="image-analyzer" className="py-2 px-1 text-xs sm:text-sm">Image Analyzer</TabsTrigger>
                </TabsList>
                <TabsContent value="recommender" className="mt-6"><AiRecommender /></TabsContent>
                <TabsContent value="enhancer" className="mt-6"><PromptEnhancer /></TabsContent>
                <TabsContent value="risk-check" className="mt-6"><ResponseChecker /></TabsContent>
                <TabsContent value="image-analyzer" className="mt-6"><ImageAnalyzer /></TabsContent>
            </Tabs>
        </main>
      </div>
    </div>
  );
}
