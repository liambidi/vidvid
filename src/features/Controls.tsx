import React from 'react';
import { Slider } from "@/src/components/ui/Slider";
import { Switch } from "@/src/components/ui/Switch";
import { Settings2 } from "lucide-react";

interface ControlsProps {
  duration: number;
  setDuration: (val: number) => void;
  motionIntensity: number;
  setMotionIntensity: (val: number) => void;
  temporalCoherence: number;
  setTemporalCoherence: (val: number) => void;
}

export function GenerationControls({
  duration, setDuration,
  motionIntensity, setMotionIntensity,
  temporalCoherence, setTemporalCoherence
}: ControlsProps) {
  
  return (
    <div className="space-y-6 pt-6 border-t border-neutral-800/80">
      <div className="flex items-center gap-2 mb-4">
        <Settings2 className="w-4 h-4 text-neutral-400" />
        <h2 className="text-lg font-medium text-neutral-200">Cinematic Parameters</h2>
      </div>

      <div className="space-y-6">
        <Slider 
          label="Sequence Duration (sec)"
          valueLabel={`${duration}s`}
          value={duration}
          min={3}
          max={20}
          step={1}
          onChange={(e) => setDuration(Number(e.target.value))}
        />

        <Slider 
          label="Motion Intensity"
          valueLabel={motionIntensity < 33 ? 'Low' : motionIntensity < 66 ? 'Medium' : 'High'}
          value={motionIntensity}
          min={0}
          max={100}
          onChange={(e) => setMotionIntensity(Number(e.target.value))}
        />

        <Slider 
          label="Temporal Coherence"
          valueLabel={`${temporalCoherence}%`}
          value={temporalCoherence}
          min={0}
          max={100}
          onChange={(e) => setTemporalCoherence(Number(e.target.value))}
        />

        <div className="space-y-4 pt-4 border-t border-neutral-800/50">
          <Switch 
            checked={true} 
            onChange={() => {}} 
            label="Enforce Face Consistency" 
          />
          <Switch 
            checked={false} 
            onChange={() => {}} 
            label="Avoid Flickering (Slower render)" 
          />
          <Switch 
            checked={true} 
            onChange={() => {}} 
            label="Physics-Based Interpolation" 
          />
        </div>
      </div>
    </div>
  );
}
