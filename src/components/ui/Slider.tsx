import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  valueLabel?: string | number;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, label, valueLabel, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        {(label || valueLabel !== undefined) && (
          <div className="flex items-center justify-between">
            {label && <label className="text-xs font-medium text-neutral-400">{label}</label>}
            {valueLabel !== undefined && <span className="text-xs font-mono text-neutral-500">{valueLabel}</span>}
          </div>
        )}
        <input
          type="range"
          className={cn(
            "w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white hover:accent-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-700",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    )
  }
)
Slider.displayName = "Slider"

export { Slider }
