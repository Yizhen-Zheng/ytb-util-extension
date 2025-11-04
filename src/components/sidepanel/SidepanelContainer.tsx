import React, { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
// import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
interface SidePanelContainerProps {
  header: React.ReactNode;
  children: React.ReactNode;
}
function SidePanelContainer({ header, children }: SidePanelContainerProps) {
  const [isOpen, setIsOpen] = useState(true);
  // const [panelPosition, setPanelPosition] = useState({ top: 72, bottom: 24 });
  const panelPosition = { top: 80, bottom: 120, right: 24, width: 400 };
  const headerHeight = 36;
  // set z-index lower than tooltip
  return (
    <div
      className="fixed right-4 z-[1000]  rounded-2xl outline-1 outline-solid outline-gray-300  bg-white overflow-hidden"
      style={{
        top: panelPosition.top,
        right: panelPosition.right,
        width: panelPosition.width,
        ...(isOpen ? { bottom: panelPosition.bottom } : {}),
      }}
    >
      {/* <div className="w-full h-full  overflow-hidden"> */}
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className={`grid grid-rows-[${headerHeight}px_1fr] h-full `}
        style={{
          gridTemplateRows: `${headerHeight}px 1fr`,
        }}
      >
        {/* header */}
        <CollapsibleTrigger asChild>
          <div className="cursor-pointer flex overflow-hidden items-center justify-between rounded-t-2xl px-4 py-0">
            {header}
            <Button
              type="button"
              className="flex w-12 items-center justify-center rounded-2xl  text-lg font-semibold transition-colors"
            >
              <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </Button>
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent asChild forceMount>
          <div className={cn("overflow-hidden", !isOpen && "hidden", "transition-all duration-300")}>
            <div className="h-full flex flex-col gap-3">{children}</div>
          </div>
        </CollapsibleContent>
      </Collapsible>
      {/* </div> */}
    </div>
  );
}

export default SidePanelContainer;
