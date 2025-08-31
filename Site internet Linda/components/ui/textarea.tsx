import * as React from "react";
import clsx from "clsx";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={clsx("w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring", className)}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
