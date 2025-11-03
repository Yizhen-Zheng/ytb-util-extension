import React, { useState } from "react";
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
  // const [panelPosition, setPanelPosition] = useState({ top: 72, bottom: 24 });
  const panelPosition = { top: 80, bottom: 120, right: 24, width: 400 };
  const headerHeight = 44;
  return (
    <div
      className="fixed right-4 z-[2147483647]  rounded-2xl outline-1 outline-solid outline-gray-300  bg-white"
      style={{
        top: panelPosition.top,
        right: panelPosition.right,
        width: panelPosition.width,
        ...(isOpen ? { bottom: panelPosition.bottom } : {}),
      }}
    >
      <div className="w-full h-full  overflow-hidden">
        <Collapsible
          open={isOpen}
          onOpenChange={setIsOpen}
          className=" grid grid-rows-[auto,1fr] h-full "
          style={{
            gridTemplateRows: `${headerHeight}px 1fr`,
          }}
        >
          <div className="flex items-center justify-between rounded-t-2xl border-b bg-white px-4 py-2">
            <h1 className="truncate text-base font-medium leading-tight"> {title} </h1>
            <CollapsibleTrigger asChild>
              <Button
                type="button"
                className="flex w-12 items-center justify-center rounded-tr-2xl bg-gray-50 p-2 text-lg font-semibold transition-colors hover:bg-gray-200 focus:outline-none"
              >
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent asChild forceMount>
            <div className="min-h-0">
              <div className="h-full overflow-hidden rounded-b-2xl border-t border-gray-400 bg-white">
                <div className="h-full flex flex-col gap-3">{children}</div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}

export default SidepanelContainer;
