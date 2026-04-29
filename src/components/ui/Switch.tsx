import * as React from "react"
import { cn } from "@/src/lib/utils"
import { motion } from "motion/react"

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked, onChange, label, ...props }, ref) => {
    return (
      <div className="flex items-center justify-between">
        {label && <span className="text-sm text-neutral-300">{label}</span>}
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={cn(
            "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
            checked ? "bg-white" : "bg-neutral-800",
            className
          )}
          ref={ref}
          {...props}
        >
          <motion.span
            layout
            initial={false}
            animate={{
              x: checked ? 16 : 0,
              backgroundColor: checked ? "#000" : "#fff"
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="inline-block h-4 w-4 rounded-full shadow-lg ring-0"
          />
        </button>
      </div>
    )
  }
)
Switch.displayName = "Switch"

export { Switch }
