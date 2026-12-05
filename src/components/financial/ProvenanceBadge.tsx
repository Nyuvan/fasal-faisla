import { ShieldCheck, FileEdit, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { DataSourceType } from "@/types/domain";

interface ProvenanceBadgeProps {
  sourceType: DataSourceType;
  label?: string;
}

const PROVENANCE_CONFIG: Record<
  DataSourceType,
  {
    defaultLabel: string;
    variant: "forest" | "sage" | "harvest";
    Icon: typeof ShieldCheck;
  }
> = {
  official_govt: {
    defaultLabel: "Official Govt Data",
    variant: "forest",
    Icon: ShieldCheck,
  },
  manual_entry: {
    defaultLabel: "Manual Buyer Offer",
    variant: "sage",
    Icon: FileEdit,
  },
  demo_data: {
    defaultLabel: "Demonstration Data",
    variant: "harvest",
    Icon: FlaskConical,
  },
};

export function ProvenanceBadge({ sourceType, label }: ProvenanceBadgeProps) {
  const { defaultLabel, variant, Icon } = PROVENANCE_CONFIG[sourceType];
  return (
    <Badge variant={variant}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      <span>{label ?? defaultLabel}</span>
    </Badge>
  );
}
