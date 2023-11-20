import { useState, useEffect } from "react";

const BREAKPOINTS = { sm: 640, md: 768, lg: 1024, xl: 1280 } as const;
type BP = keyof typeof BREAKPOINTS;

export function useBreakpoint() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const is = (bp: BP) => width >= BREAKPOINTS[bp];
  const lt = (bp: BP) => width < BREAKPOINTS[bp];

  return { width, is, lt, isMobile: width < BREAKPOINTS.md };
}
