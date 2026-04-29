import React, { useState } from 'react';
import { motion } from "motion/react";
import { Card, CardContent } from "@/src/components/ui/Card";
import { ImageDropzone } from "@/src/components/ui/ImageDropzone";
import { Textarea } from "@/src/components/ui/Textarea";
import { Button } from "@/src/components/ui/Button";
import { Sparkles, Camera, Zap } from "lucide-react";
import { enhancePrompt } from "@/src/lib/gemini";
import { Switch } from "@/src/components/ui/Switch";

interface InputStudioProps {
  startFrame: string | null;
  setStartFrame: (img: string | null) => void;
  endFrame: string | null;
  setEndFrame: (img: string | null) => void;
  prompt: string;
  setPrompt: (p: string) => void;
}

export function InputStudio({ startFrame, setStartFrame, endFrame, setEndFrame, prompt, setPrompt }: InputStudioProps) {
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [useMotionSync, setUseMotionSync] = useState(true);

  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    const enhanced = await enhancePrompt(prompt, "cinematic lighting, smooth motion");
    setPrompt(enhanced);
    setIsEnhancing(false);
  };

  const presetPrompts = [
    "Slow cinematic push sequence",
    "Drone reveal tracking shot",
    "Macro close-up, shallow DoF"
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Camera className="w-4 h-4 text-neutral-400" />
        <h2 className="text-lg font-medium text-neutral-200">Frame Context</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <ImageDropzone 
          label="Start Frame" 
          image={startFrame} 
          onImageChange={(f, d) => setStartFrame(d)} 
        />
        <ImageDropzone 
          label="End Frame (Optional)" 
          image={endFrame} 
          onImageChange={(f, d) => setEndFrame(d)} 
        />
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium text-neutral-200">Motion Prompt</h2>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-accent hover:text-blue-400 gap-1.5 h-8 px-2"
            onClick={handleEnhance}
            disabled={isEnhancing || !prompt.trim()}
          >
            {isEnhancing ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                <Sparkles className="w-3.5 h-3.5" />
              </motion.div>
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            {isEnhancing ? "Enhancing..." : "Enhance Prompt"}
          </Button>
        </div>

        <div className="relative">
          <Textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the action, camera movement, and subject transition... e.g. 'Camera pushes in slowly as the man stands up, turning into a silhouette'."
            className="h-32 text-base p-4 border-neutral-700 bg-neutral-900/50"
          />
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {presetPrompts.map(p => (
            <button 
              key={p} 
              onClick={() => setPrompt(p)}
              className="text-xs bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 px-3 py-1.5 rounded-full transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
