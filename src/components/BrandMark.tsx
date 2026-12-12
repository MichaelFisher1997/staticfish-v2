import type { ReactElement } from "react";
import { cn } from "../lib/utils";

interface BrandMarkProps {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  showText?: boolean;
}

export function BrandMark({ className, markClassName, showText = false, textClassName }: BrandMarkProps): ReactElement {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img src="/favicon.svg" width="46" height="32" alt="" className={cn("w-10 sm:w-12", markClassName)} />
      {showText && (
        <span className={cn("text-2xl font-black tracking-tighter sm:text-3xl", textClassName)}>Staticfish</span>
      )}
    </span>
  );
}

export function BrandLockup(props: Omit<BrandMarkProps, "showText">): ReactElement {
  return <BrandMark {...props} showText />;
}
