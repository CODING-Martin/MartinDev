import React from 'react';
import { Home, User, Briefcase, FileText } from 'lucide-react';
import { GLSLHills } from "@/components/ui/glsl-hills";
import { NavBar } from "@/components/ui/tubelight-navbar";

export default function DemoPage() {
  const navItems = [
    { name: 'Home', url: '#', icon: Home },
    { name: 'About', url: '#', icon: User },
    { name: 'Projects', url: '#', icon: Briefcase },
    { name: 'Resume', url: '#', icon: FileText }
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background text-foreground">
      <NavBar items={navItems} />
      <GLSLHills />
      <div className="space-y-6 pointer-events-none z-10 text-center absolute px-4">
        <h1 className="font-semibold text-5xl md:text-7xl whitespace-pre-wrap">
          <span className="italic text-4xl md:text-6xl font-thin text-foreground">
            Designs That Speak <br />
          </span>
          Louder Than Words
        </h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
          We craft stunning visuals and user-friendly experiences that <br className="hidden md:block" />
          help your brand stand out and connect with your audience.
        </p>
      </div>
    </div>
  );
}
