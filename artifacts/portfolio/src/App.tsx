import React, { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, useInView } from "framer-motion";
import { ResponsiveContainer, BarChart, XAxis, YAxis, CartesianGrid, Bar, Tooltip } from "recharts";
import { Lock, Mail, Shield, Terminal } from "lucide-react";
import { SiGithub } from "react-icons/si";

const AnimatedSection = ({ children, id, className }: { children: React.ReactNode, id?: string, className?: string }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      id={id}
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {children}
    </motion.section>
  );
};

const TerminalWidget = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayedText, setDisplayedText] = React.useState("");
  
  const fullText = `$ cat engineer.json\n\nconst engineer = {\n  languages: ["JavaScript/TypeScript", "Python", "Bash", "C/C++"],\n  infrastructure: ["Docker", "AWS", "CI/CD", "Microservices"],\n  security: ["SSDLC", "SIEM", "Burp Suite", "OWASP Top 10"]\n};\n\n// Access granted.`;

  useEffect(() => {
    if (!isInView) return;
    
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) {
          clearInterval(interval);
        }
      }, 45);
      return () => clearInterval(interval);
    }, 500);

    return () => clearTimeout(timer);
  }, [isInView]);

  const renderCode = (text: string) => {
    // Basic naive highlighting
    let html = text
      .replace(/const/g, '<span class="text-cyan-400">const</span>')
      .replace(/"(.*?)"/g, '<span class="text-emerald-400">"$1"</span>')
      .replace(/(\w+):/g, '<span class="text-white">$1</span>:');
      
    // Fix up comments
    html = html.replace(/\/\/ Access granted\./g, '<span class="text-slate-400">// Access granted.</span>');
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <div ref={ref} className="rounded-none border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
      <div className="flex items-center px-4 py-2 border-b border-slate-800 bg-slate-800/50">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="mx-auto text-xs text-slate-400 font-mono">
          bash — navaneeth@sec-ops — zsh
        </div>
      </div>
      <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 whitespace-pre-wrap overflow-x-auto min-h-[300px]">
        <div className="flex">
          {displayedText ? renderCode(displayedText) : null}
          <span className="animate-pulse text-emerald-500 ml-1">█</span>
        </div>
        {displayedText.length === fullText.length && (
          <div className="mt-2 text-slate-400">
            $ <span className="animate-pulse text-emerald-500">▌</span>
          </div>
        )}
      </div>
    </div>
  );
};

function Home() {
  const telemetryData = [
    { name: "Auth Bypass", value: 47 },
    { name: "SQLi", value: 62 },
    { name: "XSS", value: 89 },
    { name: "Command Injection", value: 34 },
    { name: "IDOR", value: 55 }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-emerald-500/30">
      {/* Background grid overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono text-emerald-500 font-bold tracking-tight">
            NS // SECURITY
          </div>
          <div className="hidden md:flex space-x-8 font-mono text-xs text-slate-400">
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#telemetry" className="hover:text-emerald-400 transition-colors">Telemetry</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-16">
        
        {/* Hero Section */}
        <AnimatedSection id="about" className="min-h-[calc(100vh-64px)] flex flex-col justify-center py-20">
          <div className="mb-6 inline-flex items-center space-x-2">
            <span className="font-mono text-xs text-slate-500 tracking-wider">
              [ SECURITY OPERATOR PROFILE v2.1 ]
            </span>
            <span className="w-1.5 h-4 bg-emerald-500 animate-pulse"></span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-4">
            Navaneeth Sajan
          </h1>
          <h2 className="text-xl md:text-2xl font-mono text-emerald-500 mb-8">
            Security & Infrastructure Engineering
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mb-12">
            B.Tech CSE (Cybersecurity & Digital Forensics) — Graduating 2027
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#" data-testid="button-deploy-resume" className="inline-flex items-center justify-center px-6 py-3 bg-emerald-500 text-black font-mono text-sm font-bold hover:bg-emerald-400 transition-colors uppercase tracking-wider">
              [ Deploy Resume ]
            </a>
            <a href="#" data-testid="button-view-github" className="inline-flex items-center justify-center px-6 py-3 border border-emerald-500/50 text-emerald-500 font-mono text-sm font-bold hover:bg-emerald-500/10 transition-colors uppercase tracking-wider">
              [ View GitHub Repository ]
            </a>
          </div>

          <div className="absolute bottom-8 left-6 flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="font-mono text-[10px] text-emerald-500 tracking-widest">SYSTEM OPERATIONAL</span>
          </div>
        </AnimatedSection>

        {/* Telemetry Section */}
        <AnimatedSection id="telemetry" className="py-24 border-t border-slate-800/50">
          <h2 className="font-mono text-xl text-white mb-2">
            // VULNERABILITY TRIAGE FREQUENCY & RESOLUTION PIPELINE
          </h2>
          <p className="font-mono text-xs text-slate-500 mb-12">
            Threat mitigation telemetry — fiscal cycle 2024
          </p>

          <div className="border border-slate-800 bg-slate-900/50 p-6 md:p-8">
            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={telemetryData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
                      <stop offset="100%" stopColor="#059669" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontFamily: 'JetBrains Mono', fontSize: 11, fill: '#94a3b8' }}
                    axisLine={{ stroke: '#334155' }}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    tick={{ fontFamily: 'JetBrains Mono', fontSize: 11, fill: '#94a3b8' }}
                    axisLine={{ stroke: '#334155' }}
                    tickLine={false}
                    dx={-10}
                  />
                  <Tooltip 
                    cursor={{ fill: '#1e293b', opacity: 0.4 }}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#f8fafc' }}
                    itemStyle={{ color: '#34d399' }}
                  />
                  <Bar dataKey="value" fill="url(#emeraldGradient)" radius={[2, 2, 0, 0]} maxBarSize={60} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </AnimatedSection>

        {/* Skills Section */}
        <AnimatedSection id="skills" className="py-24 border-t border-slate-800/50">
          <h2 className="font-mono text-xl text-white mb-12">
            // TECHNICAL STACK MANIFEST
          </h2>
          <TerminalWidget />
        </AnimatedSection>

        {/* Projects Section */}
        <AnimatedSection id="projects" className="py-24 border-t border-slate-800/50">
          <h2 className="font-mono text-xl text-white mb-12">
            // DEPLOYED ASSETS & ACTIVE PROJECTS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="group relative border border-slate-800 bg-slate-900/40 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.15)] flex flex-col h-full">
              <div className="absolute top-6 right-6 flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] text-emerald-500">ACTIVE</span>
              </div>
              
              <div className="mb-6">
                <h3 className="text-2xl font-mono font-bold text-white mb-2">Aegis</h3>
                <p className="font-mono text-xs text-slate-500">| AppSec SIEM Dashboard</p>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Node.js', 'Express', 'MongoDB'].map(tech => (
                  <span key={tech} className="px-2 py-1 bg-slate-800 border border-slate-700 font-mono text-[10px] text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
              
              <p className="text-sm text-slate-400 mb-8 flex-grow leading-relaxed">
                A real-time application security monitoring platform aggregating threat signals, building SIEM pipelines, and providing actionable vulnerability dashboards for security operations teams.
              </p>
              
              <a href="#" className="inline-block mt-auto font-mono text-xs font-bold text-emerald-500 hover:text-emerald-400 tracking-wider">
                [ VIEW PROJECT → ]
              </a>
            </div>

            {/* Card 2 */}
            <div className="group relative border border-slate-800 bg-slate-900/40 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.15)] flex flex-col h-full">
              <div className="absolute top-6 right-6 flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] text-emerald-500">ACTIVE</span>
              </div>
              
              <div className="mb-6">
                <h3 className="text-2xl font-mono font-bold text-white mb-2">HyperLink Sentinel</h3>
                <p className="font-mono text-xs text-slate-500">| Phishing Defense Platform</p>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['Electron.js', 'React'].map(tech => (
                  <span key={tech} className="px-2 py-1 bg-slate-800 border border-slate-700 font-mono text-[10px] text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
              
              <p className="text-sm text-slate-400 mb-8 flex-grow leading-relaxed">
                A cross-platform desktop application for enterprise phishing URL detection and analysis, leveraging heuristic analysis engines and behavioral URL fingerprinting.
              </p>
              
              <a href="#" className="inline-block mt-auto font-mono text-xs font-bold text-emerald-500 hover:text-emerald-400 tracking-wider">
                [ VIEW PROJECT → ]
              </a>
            </div>
          </div>
        </AnimatedSection>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950 mt-12 py-12 relative z-10">
        <div className="max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="flex items-center space-x-2 mb-4 text-slate-500">
            <Lock className="w-4 h-4" />
            <span className="font-mono text-xs">Connection Secure. End-to-End Encrypted.</span>
          </div>
          
          <div className="font-mono text-[10px] text-slate-700 mb-8">
            TLS 1.3 | AES-256-GCM | HSTS Enabled
          </div>
          
          <div className="flex space-x-6 mb-8">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-500 transition-colors">
              <SiGithub className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="mailto:navaneeth@example.com" className="text-slate-500 hover:text-emerald-500 transition-colors">
              <Mail className="w-5 h-5" />
              <span className="sr-only">Email</span>
            </a>
          </div>
          
          <div className="text-xs text-slate-600">
            © 2025 Navaneeth Sajan — All rights reserved
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <TooltipProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Switch>
          <Route path="/" component={Home} />
          <Route component={NotFound} />
        </Switch>
      </WouterRouter>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
