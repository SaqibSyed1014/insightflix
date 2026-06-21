import { ArrowUpRight } from "lucide-react";

interface GlassButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
}

export default function GlassButton({
  children,
  variant = "primary",
  href,
  className = "",
}: GlassButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-5 py-2.5 rounded-full backdrop-blur-[15px] border border-white/35 font-medium text-base font-[family-name:var(--font-satoshi)] transition-all hover:border-white/60 cursor-pointer";

  const variants = {
    primary:
      "bg-white/[0.07] backdrop-blur-[7.58px] text-white glow-effect",
    secondary:
      "text-text-muted secondary-glow-effect",
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {variant === "primary" && <ArrowUpRight className="w-6 h-6" />}
    </Tag>
  );
}
