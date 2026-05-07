import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-sky-400 text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.35)] hover:bg-sky-300",
        secondary: "bg-emerald-400 text-slate-950 shadow-[0_0_28px_rgba(34,197,94,0.28)] hover:bg-emerald-300",
        outline: "border border-white/15 bg-white/[0.04] text-slate-100 hover:border-sky-300/50 hover:bg-sky-400/10",
        destructive: "bg-red-500 text-white shadow-[0_0_28px_rgba(239,68,68,0.28)] hover:bg-red-400",
        ghost: "text-slate-100 hover:bg-white/10"
      },
      size: {
        default: "h-10 px-4",
        sm: "h-9 px-3",
        lg: "h-12 px-6 text-base"
      }
    },
    defaultVariants: { variant: "default", size: "default" }
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";

export { Button, buttonVariants };
