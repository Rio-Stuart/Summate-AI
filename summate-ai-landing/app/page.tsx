
"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mic, Upload, Sparkles, Shield, Clock, Languages, Zap, Code, Waves, FileAudio, CheckCircle2, ArrowRight, Mail } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export type Tier = {
  name: string;
  price: string;
  subtitle: string;
  cta: string;
  features: string[];
  featured?: boolean;
};

export type FeatureItem = { icon: React.ReactNode; title: string; desc: string };

export function summarize(text: string, n = 3): string {
  if (!text) return "";
  const sentences =
    text.replace(/\s+/g, " ").match(/[^.!?]+[.!?]/g)?.map((s) => s.trim()) ||
    [text.trim()];
  const tokens = text.toLowerCase().match(/[a-zA-ZÀ-ÿ']+/g) || [];
  const stop = new Set(
    "a,an,the,and,or,as,of,for,to,in,on,at,by,with,from,that,this,these,those,is,are,was,were,be,been,being,it,its,if,then,but,so,not,into,about,we,our,you,your,they,their,he,she,his,her,them,us,i,me,my,do,does,did,have,has,had".split(",")
  );
  const freq = new Map<string, number>();
  for (const t of tokens) if (!stop.has(t)) freq.set(t, (freq.get(t) || 0) + 1);
  const score = (s: string) =>
    (s.toLowerCase().match(/[a-zA-ZÀ-ÿ']+/g) || []).reduce(
      (acc, t) => acc + (freq.get(t) || 0),
      0
    ) / (s.length + 1);
  const ranked = sentences
    .map((s, i) => ({ i, s, sc: score(s) }))
    .sort((a, b) => b.sc - a.sc)
    .slice(0, Math.min(n, sentences.length))
    .sort((a, b) => a.i - b.i)
    .map((x) => `• ${x.s}`)
    .join("\n");
  return ranked;
}

// Demo data
const FEATURES: FeatureItem[] = [
  { icon: <Zap className="h-5 w-5" />, title: "Fast & accurate", desc: "State-of-the-art models deliver high-accuracy transcripts in seconds." },
  { icon: <Languages className="h-5 w-5" />, title: "Multi-language", desc: "Supports 50+ languages with automatic detection." },
  { icon: <Clock className="h-5 w-5" />, title: "Timestamps & speakers", desc: "Word-level timestamps and speaker diarization." },
  { icon: <Shield className="h-5 w-5" />, title: "Enterprise-grade security", desc: "Data encryption in transit and at rest, retention controls." },
  { icon: <FileAudio className="h-5 w-5" />, title: "Flexible inputs", desc: "Record live or upload MP3, WAV, M4A, WebM, and more." },
  { icon: <Sparkles className="h-5 w-5" />, title: "Smart summaries", desc: "Key points, action items, and highlights automatically generated." },
];

const TIERS: Tier[] = [
  { name: "Starter", price: "₹0", subtitle: "For trying things out", cta: "Start free", features: ["60 minutes / month", "Summaries & highlights", "Email support"] },
  { name: "Pro", price: "₹399", subtitle: "For power users", cta: "Go Pro", featured: true, features: ["1,500 minutes / month", "Custom prompts & styles", "Priority support"] },
  { name: "Team", price: "₹1,499", subtitle: "For teams", cta: "Start Team", features: ["6,000 minutes / month", "SAML SSO", "Admin controls"] },
  { name: "Business", price: "₹4,999", subtitle: "For organizations", cta: "Contact sales", features: ["25,000 minutes / month", "SAML SSO", "Advanced admin controls"] },
];

function runTests() {
  try {
    console.assert(summarize("") === "", "summarize(empty) => empty");
    console.assert(summarize("Hello world.", 3).trim().startsWith("• Hello world."), "single sentence bullet");
    console.assert(summarize("A. B. C. D.", 2).split("\\n").length === 2, "n limit respected");
    const pro = TIERS.find(t => t.name === "Pro");
    console.assert(pro?.price === "₹399", "Pro ₹399");
    const team = TIERS.find(t => t.name === "Team");
    console.assert(team?.price === "₹1,499", "Team ₹1,499");
    const business = TIERS.find(t => t.name === "Business");
    console.assert(business?.price === "₹4,999", "Business ₹4,999");
  } catch (e) {
    console.warn("Runtime test warning:", e);
  }
}

function NavBar({ onDemo }: { onDemo: () => void }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      el.animate(
        [{ boxShadow: "0 0 0 0 rgba(99,102,241,0)" }, { boxShadow: "0 0 0 10px rgba(99,102,241,0.35)" }, { boxShadow: "0 0 0 0 rgba(99,102,241,0)" }],
        { duration: 900, easing: "ease-out" }
      );
    } catch {}
  };
  const MotionA = (motion.a as any);
  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.div initial={{ rotate: -8, scale: 0.9 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="h-8 w-8 rounded-xl bg-slate-900 grid place-items-center">
            <Sparkles className="h-5 w-5 text-white" />
          </motion.div>
          <span className="font-semibold text-lg">Summate <span className="text-slate-500">AI</span></span>
          <Badge className="ml-2">Beta</Badge>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <MotionA href="#features" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={(e: any) => handleClick(e, "features")} className="hover:text-slate-600">Features</MotionA>
          <MotionA href="#demo" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={(e: any) => { e.preventDefault(); onDemo(); }} className="hover:text-slate-600">Demo</MotionA>
          <MotionA href="#pricing" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={(e: any) => handleClick(e, "pricing")} className="hover:text-slate-600">Pricing</MotionA>
          <MotionA href="#api" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={(e: any) => handleClick(e, "api")} className="hover:text-slate-600">API</MotionA>
          <MotionA href="#faq" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={(e: any) => handleClick(e, "faq")} className="hover:text-slate-600">FAQ</MotionA>
        </nav>
        <div className="flex items-center gap-2">
          <Button className="hidden sm:inline-flex" variant="ghost" onClick={onDemo}>Try Demo</Button>
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Button>Get Started <ArrowRight className="ml-1 h-4 w-4" /></Button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

function Hero({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-bold leading-tight">
            Turn audio into <span className="bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">concise notes</span> in seconds
          </motion.h1>
          <p className="mt-5 text-lg text-slate-700 max-w-xl">
            Summate AI transcribes meetings, lectures, and voice memos and delivers crisp summaries, action items, and highlights.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" onClick={onDemo}><Mic className="mr-2 h-5 w-5"/>Try the live demo</Button>
            <Button size="lg" variant="outline" ><a href="#api" className="flex items-center"><Code className="mr-2 h-5 w-5"/>View API</a></Button>
          </div>
          <div className="mt-6 flex items-center gap-6 text-sm text-slate-600">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> No credit card</div>
            <div className="flex items-center gap-2"><Shield className="h-4 w-4"/> SOC2-ready architecture</div>
            <div className="flex items-center gap-2"><Waves className="h-4 w-4"/> Multi-format audio</div>
          </div>
        </div>
        <DemoCard />
      </div>
    </section>
  );
}

function LogosRow() {
  return (
    <section className="py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 opacity-70">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 rounded bg-slate-200/70" />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesGrid() {
  return (
    <section id="features" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Everything you need to go from audio to insight</h2>
          <p className="mt-3 text-slate-600">Accurate transcription paired with structured, actionable summaries.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.05 }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">{f.icon}{f.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600">{f.desc}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoCard() {
  const [activeTab, setActiveTab] = useState("record");
  const [recording, setRecording] = useState(false);
  const [mediaSupported, setMediaSupported] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");
  const [summary, setSummary] = useState("");
  const [processing, setProcessing] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    runTests();
    setMediaSupported(typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia);
  }, []);

  const startRecording = async () => {
    if (!mediaSupported) return;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    recorderRef.current = rec;
    chunksRef.current = [];
    rec.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
    rec.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    };
    rec.start();
    setRecording(true);
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    recorderRef.current?.stream.getTracks().forEach(t => t.stop());
    setRecording(false);
  };

  const mockProcess = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 900));
    const fakeTranscript = `Good morning team. Today we'll review product progress, marketing launch dates, and budget updates. Shipping is on track for next Wednesday. Marketing will publish the teaser video on Friday. Action items: Priya will finalize the pricing sheet, Alex will coordinate the beta cohort, and I will prepare the Q4 roadmap.`;
    setTranscript(fakeTranscript);
    setSummary(summarize(fakeTranscript, 4));
    setProcessing(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAudioUrl(URL.createObjectURL(file));
    await mockProcess();
  };

  return (
    <motion.div initial={{opacity:0, y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6, delay:0.1}} className="relative" id="demo">
      <Card className="shadow-2xl border-slate-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FileAudio className="h-5 w-5"/> Quick Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="record" className="flex items-center gap-2"><Mic className="h-4 w-4"/> Record</TabsTrigger>
              <TabsTrigger value="upload" className="flex items-center gap-2"><Upload className="h-4 w-4"/> Upload</TabsTrigger>
            </TabsList>
            <TabsContent value="record" className="mt-4">
              <div className="space-y-3">
                {!mediaSupported && (<p className="text-sm text-slate-600">Your browser doesn't allow mic access here. Try Chrome on desktop or use Upload.</p>)}
                <div className="flex items-center gap-3">
                  {!recording ? (
                    <Button onClick={startRecording}><Mic className="mr-2 h-4 w-4"/> Start Recording</Button>
                  ) : (
                    <Button variant="destructive" onClick={stopRecording}><Waves className="mr-2 h-4 w-4"/> Stop</Button>
                  )}
                  <Button variant="outline" onClick={mockProcess} disabled={processing}>
                    {processing ? "Processing…" : "Transcribe & Summarize"}
                  </Button>
                </div>
                {audioUrl && (<audio src={audioUrl} controls className="w-full" />)}
              </div>
            </TabsContent>
            <TabsContent value="upload" className="mt-4">
              <div className="space-y-3">
                <Input ref={fileRef} type="file" accept="audio/*" onChange={handleUpload} />
                <Button variant="outline" onClick={mockProcess} disabled={processing}>
                  {processing ? "Processing…" : "Transcribe & Summarize"}
                </Button>
                {audioUrl && (<audio src={audioUrl} controls className="w-full" />)}
              </div>
            </TabsContent>
          </Tabs>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div>
              <h4 className="font-semibold mb-2">Transcript</h4>
              <Textarea value={transcript} onChange={(e)=>setTranscript(e.target.value)} placeholder="Transcript will appear here (demo uses mock data)." className="min-h-[160px]" />
            </div>
            <div>
              <h4 className="font-semibold mb-2">Summary</h4>
              <Textarea value={summary} onChange={(e)=>setSummary(e.target.value)} placeholder="Bulleted summary will appear here." className="min-h-[160px]" />
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="secondary" onClick={()=>setSummary(summarize(transcript, 4))}>Summarize Text</Button>
                <Button size="sm" variant="outline" onClick={()=>{setTranscript("");setSummary("")}}>Clear</Button>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-4">This demo runs entirely in your browser for illustration. Connect the buttons to your real API to enable server-grade transcription and summarization.</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CodeBlock({ label, code }: { label?: string; code: string }) {
  return (
    <div className="rounded-2xl border bg-slate-50">
      {label && (<div className="px-4 py-2 text-xs font-medium text-slate-600 border-b">{label}</div>)}
      <pre className="p-4 text-sm font-mono whitespace-pre overflow-auto"><code>{code}</code></pre>
    </div>
  );
}

function ApiSection() {
  const [showCode, setShowCode] = useState(false);

  const curl = `# cURL
\\
curl https://api.summate.ai/v1/transcriptions \\\
  -H "Authorization: Bearer $SUMMATE_API_KEY" \\\
  -F file=@meeting.m4a \\\
  -F summarize=true

# Response (truncated)
{
  "id": "tr_123",
  "text": "...",
  "summary": ["...", "..."],
  "language": "en",
  "duration": 1321.4
}`;

  const jsFetch = `// JavaScript (fetch)
const form = new FormData();
form.append('file', myAudioFile);
form.append('summarize', 'true');
const res = await fetch('https://api.summate.ai/v1/transcriptions', {
  method: 'POST',
  headers: { Authorization: 'Bearer ' + process.env.NEXT_PUBLIC_SUMMATE_KEY },
  body: form
});
const data = await res.json();
console.log(data.summary);`;

  const webhook = `POST https://yourapp.com/webhooks/summate
{
  "event": "transcription.completed",
  "data": {
    "id": "tr_123",
    "text": "...",
    "summary": ["Action items...", "Decisions...", "Next steps..."],
    "metadata": { "projectId": "abc" }
  }
}`;

  return (
    <section id="api" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Developer-first API</h2>
            <p className="mt-3 text-slate-600">Send audio, receive transcript and summary. Built for modern stacks.</p>
            <div className="mt-6">
              <Button variant={showCode ? "secondary" : "outline"} onClick={() => setShowCode(v => !v)}>
                {showCode ? "Hide API examples" : "Show API examples"}
              </Button>
            </div>
            {showCode && (
              <div className="mt-6 space-y-4">
                <CodeBlock label="cURL" code={curl} />
                <CodeBlock label="JavaScript (fetch)" code={jsFetch} />
              </div>
            )}
          </div>
          {showCode && (
            <Card>
              <CardHeader><CardTitle>Webhook payload</CardTitle></CardHeader>
              <CardContent>
                <CodeBlock code={webhook} />
                <p className="text-slate-600 mt-3 text-sm">Set <code className="px-1 rounded bg-slate-100 font-mono">WEBHOOK_URL</code> in your dashboard to receive results asynchronously.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Simple, scalable pricing</h2>
          <p className="mt-3 text-slate-600">Start free. Upgrade as your team grows.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <Card key={tier.name} className={tier.featured ? "border-slate-900 shadow-lg" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{tier.name}</CardTitle>
                  {tier.featured && <Badge>Popular</Badge>}
                </div>
                <div className="mt-2">
                  <div className="text-3xl font-bold">{tier.price}<span className="text-base font-medium text-slate-500">/mo</span></div>
                  <div className="text-slate-600">{tier.subtitle}</div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-700">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>{f}</li>
                  ))}
                </ul>
                <Button className="w-full mt-6">{tier.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl font-bold">Ready to Summate?</h3>
          <p className="mt-2 text-slate-600">Spin up your workspace and ship meeting notes everyone actually reads.</p>
        </div>
        <form className="grid sm:grid-cols-[1fr_auto] gap-3">
          <Input type="email" placeholder="Work email" required />
          <Button type="submit">Request access</Button>
        </form>
      </div>
    </section>
  );
}

function FaqSection() {
  const items = [
    { q: "Is the demo doing real transcription?", a: "The on-page demo is a front-end illustration that uses mock data. Connect it to your backend to enable full transcription and summarization." },
    { q: "Which audio formats are supported?", a: "Common formats like MP3, WAV, M4A, AAC, OGG, and WebM." },
    { q: "Do you store my audio?", a: "You control retention. For enterprise, we support regional processing and optional no-trace mode." },
    { q: "Can I customize summaries?", a: "Yes. Provide custom prompts or select styles: bullets, decisions, tasks, risks, and more." },
  ];
  return (
    <section id="faq" className="py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center">FAQ</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <Card key={i}>
              <CardHeader><CardTitle className="text-lg">{item.q}</CardTitle></CardHeader>
              <CardContent className="text-slate-600">{item.a}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-slate-900 grid place-items-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold">Summate AI</span>
        </div>
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} Summate, Inc. All rights reserved.</div>
        <div className="flex items-center gap-3 text-sm">
          <a href="#" className="hover:text-slate-700">Privacy</a>
          <a href="#" className="hover:text-slate-700">Terms</a>
          <a href="#" className="hover:text-slate-700 flex items-center gap-1"><Mail className="h-4 w-4"/> contact@summate.ai</a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  const scrollToWithHighlight = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      el.animate(
        [{ boxShadow: "0 0 0 0 rgba(59,130,246,0)" }, { boxShadow: "0 0 0 10px rgba(59,130,246,0.35)" }, { boxShadow: "0 0 0 0 rgba(59,130,246,0)" }],
        { duration: 900, easing: "ease-out" }
      );
    } catch {}
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 relative overflow-hidden">
      <motion.div aria-hidden initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: "easeOut" }} className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full blur-3xl" style={{ background: "radial-gradient(closest-side, rgba(59,130,246,0.15), rgba(59,130,246,0))" }} />
      <NavBar onDemo={() => scrollToWithHighlight("demo")} />
      <Hero onDemo={() => scrollToWithHighlight("demo")} />
      <motion.div id="logos" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <LogosRow />
      </motion.div>
      <motion.div id="features" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <FeaturesGrid />
      </motion.div>
      <motion.div id="pricing" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <PricingSection />
      </motion.div>
      <motion.div id="api" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <ApiSection />
      </motion.div>
      <motion.div id="cta" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <CtaSection />
      </motion.div>
      <motion.div id="faq" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
        <FaqSection />
      </motion.div>
      <Footer />
    </div>
  );
}
