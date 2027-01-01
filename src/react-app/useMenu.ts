import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

const query = "(max-width: 940px)";

export function useMenu() {
  const [compact, setCompact] = useState(() => matchMedia(query).matches);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const expanded = compact && open;

  useEffect(() => {
    const media = matchMedia(query);
    const change = () => {
      const focusWasInNav = nav.current?.contains(document.activeElement);
      const focusWasOnButton = document.activeElement === button.current;
      flushSync(() => {
        setCompact(media.matches);
        setOpen(false);
      });
      if (media.matches && focusWasInNav) button.current?.focus();
      if (!media.matches && focusWasOnButton) nav.current?.querySelector("a")?.focus();
    };
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [expanded]);

  const follow = (event: MouseEvent) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || !compact || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    flushSync(() => setOpen(false));
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  };

  return { compact, open, expanded, button, nav, toggle: () => setOpen((value) => !value), follow };
}
