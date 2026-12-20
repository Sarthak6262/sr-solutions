import React from "react";
import {
  AppWindow,
  Cpu,
  Globe,
  Layers,
  Rocket,
  Workflow,
} from "lucide-react";
import type { ServiceItem } from "@/lib/types";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  switch (name) {
    case "Globe":
      return <Globe className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "AppWindow":
      return <AppWindow className={className} />;
    case "Rocket":
      return <Rocket className={className} />;
    case "Workflow":
      return <Workflow className={className} />;
    default:
      return <Globe className={className} />;
  }
}
