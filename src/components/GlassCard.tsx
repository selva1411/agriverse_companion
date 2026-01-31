import { cn } from "@/lib/utils";
import { ReactNode, CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  style?: CSSProperties;
}

const GlassCard = ({ children, className, hover = true, glow = false, style }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "glass-card rounded-3xl p-6 transition-all duration-500",
        hover && "hover:scale-[1.02] cursor-pointer",
        glow && "pulse-glow",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};

export default GlassCard;
