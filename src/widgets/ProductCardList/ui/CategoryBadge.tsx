import { Tag } from "lucide-react";
import { getCategoryColor } from "@/coloring";
import { cn } from "@/shared/lib/tailwind";
import { Badge } from "@/shared/ui/badge";

interface CategoryBadgeProps {
  name: string;
  slug?: string;
  className?: string;
  variant?: "default" | "overlay";
}

export function CategoryBadge({
  name,
  slug,
  className,
  variant = "default",
}: CategoryBadgeProps) {
  const isOverlay = variant === "overlay";
  // Use slug if available for better color matching, otherwise use name
  const colors = getCategoryColor(slug ?? name);

  return (
    <Badge
      className={cn(
        "group relative overflow-hidden px-3 py-1.5 font-semibold text-sm shadow-sm transition-all duration-300 hover:shadow-md",
        colors.border,
        `bg-gradient-to-r ${colors.bgFrom} ${colors.bgTo}`,
        colors.text,
        colors.hoverBorder,
        colors.hoverShadow,
        colors.darkBgFrom,
        colors.darkBgTo,
        isOverlay && "opacity-70 backdrop-blur-sm hover:opacity-100",
        className
      )}
      variant="outline"
    >
      <div className="flex items-center gap-1.5">
        <Tag className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
        <span className="relative z-10">{name}</span>
      </div>
      <div className="-z-0 absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </Badge>
  );
}
