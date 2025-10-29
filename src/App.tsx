import React, { useEffect, useMemo, useState } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Input } from "./components/ui/input";
import { Accordion, AccordionItem } from "./components/ui/accordion";
import { Github, Linkedin, Mail, Download, ExternalLink, Filter, Search } from "lucide-react";

const RESUME_URL = "/resume.pdf"; // Replace with your actual PDF if hosted elsewhere
const LINKS = {
  linkedin: "https://www.linkedin.com/in/isaac-brown-847ab9198",
  github: "https://github.com/c0nc0der",
  email: "mailto:isaac_brown1@yahoo.com",
};

type Tag = "Estimating" | "Embedded" | "Power" | "Controls";
type Project = {
  title: string;
  year?: string;
  category: Tag;
  summary: string;
  bullets: string[];
  tags: string[];
  href?: string;
};

export default function App() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<null | Tag>(null);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/projects.json").then(r => r.json()).then(setProjects);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTag = active ? p.category === active : true;
      const matchesText = q
        ? [p.title, p.summary, ...p.bullets, ...p.tags].join(" ").toLowerCase().includes(q)
        : true;
      return matchesTag && matchesText;
    });
  }, [query, active, projects]);

  const TAGS: Tag[] = ["Estimating", "Embedded", "Power", "Controls"];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/80 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-semibold tracking-tight">Isaac Brown</span>
          <nav className="hidden sm:flex gap-3">
            <Button className="h-8" variant="ghost" onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>Projects</Button>
            <Button className="h-8" variant="ghost" onClick={() => document.getElementById("about")?.scrollIntoView({behavior:"smooth"})}>About</Button>
            <Button className="h-8" variant="ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>Contact</Button>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2" onClick={()=>window.open(LINKS.linkedin, "_blank") }><Linkedin className="h-4 w-4"/>LinkedIn</Button>
            <Button variant="outline" size="sm" className="gap-2" onClick={()=>window.open(LINKS.github, "_blank") }><Github className="h-4 w-4"/>GitHub</Button>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 pt-10 pb-8">
        <div className="grid md:grid-cols-5 gap-6 items-center">
          <div className="md:col-span-3">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">Electrical Estimator & Electrical Designer‑EIT</h1>
            <p className="mt-3 text-slate-700">
              Recent BASc (Electrical Engineering, Systems & Electronics). I build concise takeoffs in <strong>Bluebeam Revu</strong>
              and design embedded/power systems (Arduino, control, and small‑signal electronics).
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button className="gap-2" onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}><Filter className="h-4 w-4"/>View Projects</Button>
              <Button variant="outline" className="gap-2" onClick={() => window.open(RESUME_URL, "_blank")}><Download className="h-4 w-4"/>Download Résumé</Button>
            </div>
            <p className="mt-3 text-xs text-slate-500">Ottawa, ON · 613‑400‑3632 · <a className="underline" href={LINKS.email}>isaac_brown1@yahoo.com</a></p>
          </div>
          <Card className="md:col-span-2">
            <CardHeader className="pb-2"><CardTitle className="text-base">Core Tools</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <span>Bluebeam Revu</span>
                <span>Revit / AutoCAD</span>
                <span>MATLAB</span>
                <span>Python / C</span>
                <span>Arduino (Mega/Nano)</span>
                <span>PCB & Soldering</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="projects" className="bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
            <div className="flex items-center gap-2">
              <div className="flex gap-1 rounded-xl border border-slate-200 p-1 bg-slate-50">
                <Button size="sm" variant={active === null ? "default" : "ghost"} onClick={() => setActive(null)}>All</Button>
                {TAGS.map((t) => (
                  <Button key={t} size="sm" variant={active === t ? "default" : "ghost"} onClick={() => setActive(t)}>{t}</Button>
                ))}
              </div>
              <div className="relative">
                <Search className="h-4 w-4 absolute left-2 top-2.5 text-slate-400" />
                <Input className="pl-8 w-56" placeholder="Search projects..." value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            {filtered.map((p) => (
              <Card key={p.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span>{p.title}</span>
                    {p.year && <Badge variant="secondary" className="text-[10px]">{p.year}</Badge>}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-700">
                  <p>{p.summary}</p>
                  <ul className="mt-3 list-disc pl-5 space-y-1">
                    {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => <Badge key={t} variant="outline" className="rounded-full">{t}</Badge>)}
                  </div>
                  {p.href && (
                    <div className="mt-4">
                      <Button variant="ghost" size="sm" className="gap-2" onClick={() => window.open(p.href, "_blank") }>
                        <ExternalLink className="h-4 w-4" /> View details
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10">
            <Accordion>
              <AccordionItem title="Estimator workflow notes (Bluebeam)">
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-700">
                  <li>Tool Chest groups by category (Lighting, Emergency, Fire Alarm, Distribution)</li>
                  <li>Color‑coded markups + labels for per‑type counts</li>
                  <li>CSV/PDF exports for roll‑ups and comparisons</li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Embedded system details (Arduino)">
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-700">
                  <li>Arduino Mega + ULN2003 with 28BYJ‑48 stepper</li>
                  <li>RTTTL audio, PWM LED fades, LCD + encoder UI</li>
                  <li>anyRTTTL, AccelStepper, LiquidCrystal libs</li>
                </ul>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">About</h2>
        <p className="mt-3 text-slate-700 max-w-3xl text-sm">
          I’m an electrical engineering graduate focused on <strong>estimating</strong> (takeoffs, fixture/device counts, distribution,
          reporting) and <strong>design</strong> (embedded control, LEDs/actuators, power & controls). I value readable documentation,
          precise markups, and clean handoffs.
        </p>
      </section>

      <section id="contact" className="bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button className="gap-2" onClick={() => location.href = LINKS.email }><Mail className="h-4 w-4"/>Email</Button>
            <Button variant="outline" className="gap-2" onClick={() => window.open(LINKS.linkedin, "_blank")}><Linkedin className="h-4 w-4"/>LinkedIn</Button>
            <Button variant="outline" className="gap-2" onClick={() => window.open(LINKS.github, "_blank")}><Github className="h-4 w-4"/>GitHub</Button>
            <Button variant="secondary" className="gap-2" onClick={() => window.open(RESUME_URL, "_blank")}><Download className="h-4 w-4"/>Résumé</Button>
          </div>

          <Card className="mt-6 max-w-xl">
            <CardHeader className="pb-2"><CardTitle className="text-base">Quick message</CardTitle></CardHeader>
            <CardContent>
              <form action="https://formspree.io/f/mvgvrzan" method="POST" className="grid gap-3 text-sm">
                <Input name="name" placeholder="Your name" required />
                <Input type="email" name="email" placeholder="Your email" required />
                <Input name="subject" placeholder="Subject" />
                <textarea name="message" placeholder="Message" className="min-h-[120px] rounded-md border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-slate-400" required />
                <div className="flex items-center gap-2">
                  <Button type="submit" className="gap-2">Send <Mail className="h-4 w-4"/></Button>
                  <span className="text-xs text-slate-500">Powered by Formspree</span>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="max-w-5xl mx-auto px-4 py-8 text-xs text-slate-500">
        © {new Date().getFullYear()} Isaac Brown · Ottawa, Canada
      </footer>
    </div>
  );
}
