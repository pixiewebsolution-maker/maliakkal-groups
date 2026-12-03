import type { ReactNode } from "react";
import { MotionObserver } from "@/components/MotionObserver";

/**
 * Re-mounts on every navigation, giving each page a soft fade in. The
 * observer sits here so it starts only after the page itself has hydrated.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="page-in">
      {children}
      <MotionObserver />
    </div>
  );
}
