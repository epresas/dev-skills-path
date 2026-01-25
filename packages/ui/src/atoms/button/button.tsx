import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../utils";
import { type ButtonProps } from "./types/button.types";
import { buttonVariants } from "./configurations/button.variants";

/**
 * Polymorphic Button component that can render as a different element using the 'asChild' prop.
 */
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button };
