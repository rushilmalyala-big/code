import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import type { ComponentProps } from "react";

export function CodeEditor({
  className,
  ...props
}: ComponentProps<typeof Textarea>) {
  return (
    <Textarea
      className={cn(
        "font-code text-sm bg-muted/30 border-input focus-visible:ring-primary resize-y min-h-[200px] lg:min-h-[300px] h-full",
        className
      )}
      {...props}
    />
  );
}
