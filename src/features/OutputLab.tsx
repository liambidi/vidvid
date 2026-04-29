import React from 'react';
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, Maximize, Download, LayoutTemplate, RotateCcw, Activity } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

interface OutputLabProps {
  isGenerating: boolean;
  videoUrl: string | null;
}

export function OutputLab({ isGenerating, videoUrl }: OutputLabProps) {
  
  return (
    <div className="flex flex-col h-full bg-[#080808] rounded-xl border border-neutral-800 overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10 flex gap-2">
         <span className="px-3 py-1 text-xs font-mono bg-black/60 backdrop-blur-md rounded-full border border-neutral-700 text-neutral-300">
           Output Mode
         </span>
      </div>

      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Placeholder background pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div 
              key="generating"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full text-neutral-800" viewBox="0 0 100 100">
                   <circle cx="50" cy="50" r="45" fill="none" strokeWidth="2" stroke="currentColor"/>
                </svg>
                <motion.svg 
                  className="absolute inset-0 w-full h-full text-accent drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
                  viewBox="0 0 100 100"
                  initial={{ strokeDasharray: "0 283" }}
                  animate={{ strokeDasharray: ["0 283", "283 283"] }}
                  transition={{ duration: 15, ease: "linear", repeat: Infinity }}
                >
                   <circle cx="50" cy="50" r="45" fill="none" strokeWidth="2" stroke="currentColor" strokeLinecap="round" transform="rotate(-90 50 50)"/>
                </motion.svg>
                <Activity className="w-8 h-8 text-white animate-pulse" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium text-white mb-1">Synthesizing Frames</p>
                <p className="text-sm text-neutral-400 font-mono">Applying latent motion trajectory...</p>
              </div>
            </motion.div>
          ) : videoUrl ? (
            <motion.div 
              key="video"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative w-full h-full flex items-center justify-center group"
            >
              {/* In a real scenario, this is a <video> element. For prototype, we show a mock container. */}
              <div className="w-[80%] aspect-video bg-neutral-900 rounded-lg overflow-hidden border border-neutral-700 shadow-2xl relative">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/20 to-transparent">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/20 transform group-hover:scale-105 transition-transform cursor-pointer">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-1 bg-neutral-700 rounded-full mb-3 overflow-hidden">
                     <div className="h-full bg-accent w-1/3"></div>
                  </div>
                  <div className="flex justify-between items-center text-white">
                    <div className="flex gap-4">
                      <Pause className="w-5 h-5 cursor-pointer" />
                      <span className="text-xs font-mono">00:03 / 00:10</span>
                    </div>
                    <div className="flex gap-4">
                      <LayoutTemplate className="w-5 h-5 cursor-pointer" />
                      <Maximize className="w-5 h-5 cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center max-w-sm px-6"
            >
              <div className="w-16 h-16 bg-neutral-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner border border-neutral-800">
                <Play className="w-8 h-8 text-neutral-600 ml-1" />
              </div>
              <h3 className="text-xl font-medium text-neutral-200 mb-2">Ready to Render</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Add starting frames and configure your cinematic motion prompt to generate your sequence.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {videoUrl && !isGenerating && (
        <div className="h-20 border-t border-neutral-800 bg-[#0a0a0a] flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
             <Button variant="outline" size="sm" className="gap-2">
               <RotateCcw className="w-4 h-4" /> Regenerate
             </Button>
             <Button variant="outline" size="sm" className="gap-2">
               Compare A/B
             </Button>
          </div>
          <Button variant="primary" className="gap-2">
            <Download className="w-4 h-4" /> Export MP4
          </Button>
        </div>
      )}
    </div>
  );
}
