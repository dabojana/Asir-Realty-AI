import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:shadow-primary/20": variant === "primary",
            "bg-transparent text-primary border-2 border-primary/40 hover:border-primary hover:bg-primary/5": variant === "outline",
            "bg-transparent text-foreground hover:bg-muted": variant === "ghost",
            "bg-destructive text-destructive-foreground hover:bg-destructive/90": variant === "danger",
          },
          {
            "text-sm px-3 py-2 h-9": size === "sm",
            "text-sm px-5 py-2.5 h-11": size === "md",
            "text-base px-7 py-3 h-13": size === "lg",
          },
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 me-2 animate-spin" />}
        {children}
      </button>
    );
  }
);
GlowButton.displayName = "GlowButton";