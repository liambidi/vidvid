/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from "motion/react";
import { Film, Menu, LayoutDashboard, Layers, Workflow, CheckCircle2 } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Tabs } from "@/src/components/ui/Tabs";
import { InputStudio } from "@/src/features/InputStudio";
import { GenerationControls } from "@/src/features/Controls";
import { OutputLab } from "@/src/features/OutputLab";

export default function App() {
  const [activeTab, setActiveTab] = useState('studio');
  
  // App State
  const [startFrame, setStartFrame] = useState<string | null>(null);
  const [endFrame, setEndFrame] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  
  // Control State
  const [duration, setDuration] = useState<number>(5);
  const [motionIntensity, setMotionIntensity] = useState<number>(50);
  const [temporalCoherence, setTemporalCoherence] = useState<number>(85);

  // Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const canGenerate = startFrame && prompt.trim().length > 0;

  const handleGenerate = () => {
    if (!canGenerate) return;
    setIsGenerating(true);
    // Simulate generation time
    setTimeout(() => {
      setIsGenerating(false);
      setVideoUrl('mock-generated-video.mp4');
    }, 4000);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#050505] text-neutral-200">
      {/* Top Navbar */}
      <header className="h-14 border-b border-neutral-800 bg-[#0a0a0a] flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center font-bold text-lg shadow-[0_0_15px_rgba(255,255,255,0.15)]">
              <Film className="w-4 h-4" />
            </div>
            <span className="font-semibold text-lg tracking-tight">CineMorph AI</span>
            <span className="ml-2 px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-400 text-[10px] font-mono tracking-widest uppercase">Pro</span>
          </div>

          <nav className="flex ml-4 md:ml-8 w-64 md:w-80">
             <Tabs 
               activeTab={activeTab}
               onChange={setActiveTab}
               tabs={[
                 { id: 'studio', label: 'Inputs', icon: <LayoutDashboard className="w-4 h-4 hidden sm:block" /> },
                 { id: 'storyboard', label: 'Preview', icon: <Layers className="w-4 h-4 hidden sm:block" /> }
               ]}
               className="h-9 w-full"
             />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex text-xs font-mono text-neutral-500 mr-2">
            Remaining Credits: 1,240
          </div>
          <Button variant="outline" size="sm" className="hidden sm:flex rounded-full">
            History
          </Button>
          <Button variant="primary" size="sm" className="rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Upgrade
          </Button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar - Input & Controls */}
        <section className={`w-full md:w-[400px] xl:w-[480px] h-full border-r border-neutral-800 bg-[#0a0a0a] flex-col shrink-0 flex-none relative ${activeTab === 'studio' ? 'flex' : 'hidden md:flex'}`}>
          <div className="flex-1 overflow-y-auto p-6 pb-32">
             <InputStudio 
               startFrame={startFrame}
               setStartFrame={setStartFrame}
               endFrame={endFrame}
               setEndFrame={setEndFrame}
               prompt={prompt}
               setPrompt={setPrompt}
             />
             
             <GenerationControls 
               duration={duration} setDuration={setDuration}
               motionIntensity={motionIntensity} setMotionIntensity={setMotionIntensity}
               temporalCoherence={temporalCoherence} setTemporalCoherence={setTemporalCoherence}
             />
          </div>

          {/* Action Footer locked to bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-neutral-800/80 bg-neutral-900/40 backdrop-blur-xl z-10 shrink-0">
             <Button
               variant="primary"
               onClick={handleGenerate}
               disabled={!canGenerate || isGenerating}
               className="w-full h-12 text-base rounded-xl font-medium shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all"
             >
               {isGenerating ? (
                 <span className="flex items-center gap-2">Generating Sequence...</span>
               ) : !canGenerate ? (
                 <span className="flex items-center gap-2">Add Input to Generate</span>
               ) : (
                 <span className="flex items-center gap-2"><SparklesIcon /> Generate Synthesis</span>
               )}
             </Button>
             
             <div className="mt-3 flex items-center justify-between text-xs text-neutral-500 px-1 font-mono">
                <span>Cost: ~12 credits</span>
                <span className="text-zinc-600">Model: CineMorph-v4-Turbo</span>
             </div>
          </div>
        </section>

        {/* Right Output Area */}
        <section className={`flex-1 h-full bg-[#050505] p-3 md:p-6 min-w-0 ${activeTab === 'storyboard' ? 'block' : 'hidden md:block'}`}>
           <OutputLab isGenerating={isGenerating} videoUrl={videoUrl} />
        </section>

      </main>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.8491 2.33924C11.3061 1.0506 13.1257 1.0506 13.5826 2.33924L15.1166 6.66699C15.3045 7.1969 15.7275 7.61994 16.2575 7.8078L20.5852 9.34181C21.8738 9.79878 21.8738 11.6184 20.5852 12.0754L16.2575 13.6094C15.7275 13.7972 15.3045 14.2203 15.1166 14.7502L13.5826 19.0779C13.1257 20.3666 11.3061 20.3666 10.8491 19.0779L9.31514 14.7502C9.12727 14.2203 8.70423 13.7972 8.17432 13.6094L3.84657 12.0754C2.55794 11.6184 2.55794 9.79878 3.84657 9.34181L8.17432 7.8078C8.70423 7.61994 9.12727 7.1969 9.31514 6.66699L10.8491 2.33924Z" fill="currentColor"/>
    </svg>
  )
}
