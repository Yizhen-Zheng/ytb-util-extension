import React, { useLayoutEffect, useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
// import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
interface SidepanelContainerProps {
  title: React.ReactNode;
  children: React.ReactNode;
}
function SidepanelContainer({ title, children }: SidepanelContainerProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [panelPosition, setPanelPosition] = useState({ top: 72, bottom: 24 });

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const PLAYER_SELECTORS = [
      "ytd-watch-flexy #full-bleed-container",
      "ytd-watch-flexy #player-theater-container",
      "ytd-watch-flexy #player-wide-container",
      "ytd-watch-flexy #player-container",
      "ytd-watch-flexy #player",
      "#player-theater-container",
      "#player-container",
      "#player",
      ".html5-video-player",
      "video.html5-main-video",
    ];

    const findPlayerRect = () => {
      for (const selector of PLAYER_SELECTORS) {
        const element = document.querySelector<HTMLElement>(selector);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.height > 0 && rect.width > 0) {
          return rect;
        }
      }
      return null;
    };

    const updatePanelPosition = () => {
      const rect = findPlayerRect();
      if (!rect) return;

      const top = Math.round(rect.top);
      const bottom = Math.round(window.innerHeight - rect.bottom);

      setPanelPosition((prev) => {
        const next = { top, bottom };

        if (Math.abs(prev.top - next.top) < 1 && Math.abs(prev.bottom - next.bottom) < 1) {
          return prev;
        }

        return next;
      });
    };

    updatePanelPosition();

    // const handleScroll = () => updatePanelPosition();//maybe it's better fixed position
    const handleResize = () => updatePanelPosition();

    // window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const flexy = document.querySelector("ytd-watch-flexy");
    const mutationObserver =
      flexy != null
        ? new MutationObserver(() => {
            updatePanelPosition();
          })
        : null;

    if (mutationObserver && flexy) {
      mutationObserver.observe(flexy, {
        attributes: true,
        attributeFilter: ["class", "theater", "fullscreen"],
      });
    }

    let iteration = 0;
    const intervalId = window.setInterval(() => {
      iteration += 1;
      updatePanelPosition();
      if (iteration >= 10) {
        window.clearInterval(intervalId);
      }
    }, 500);

    return () => {
      // window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (mutationObserver) mutationObserver.disconnect();
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="fixed right-4 z-2147483647 w-[350px] font-sans text-black rounded-2xl"
      style={{
        top: panelPosition.top,
        ...(isOpen ? { bottom: panelPosition.bottom } : {}),
      }}
    >
      <div className="flex flex-row overflow-auto justify-between itemscenter  border border-[#ddd] bg-white rounded-t-2xl">
        <h1 className="w-3/4 pl-4 text-2xl">{title}</h1>
        <CollapsibleTrigger asChild>
          <Button
            type="button"
            className="flex w-12  items-center justify-between bg-gray-50 pr-4 text-lg font-semibold text-black transition-colors hover:bg-gray-200 focus:outline-none rounded-tr-2xl "
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="flex-1 overflow-hidden border-t border-gray-400 p-0 min-h-0 transition-[height,opacity] duration-200 data-[state=closed]:pointer-events-none data-[state=closed]:h-0 data-[state=closed]:opacity-0">
        <div className="flex flex-col gap-3 h-full bg-white transition-all duration-300">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default SidepanelContainer;
