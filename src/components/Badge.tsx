import { type HTMLAttributes, forwardRef } from "react"
import clsx from "clsx"

export const CmdBadge = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>>(
  function CmdBadge({ className, children, ...props }, ref) {
    return (
      <span
        ref={ref}
        className={clsx(
          "font-mono bg-fg/25 px-1 py-0.5 rounded-sm",
          className
        )}
        {...props}
      >
        {children}
      </span>
    )
  }
)
