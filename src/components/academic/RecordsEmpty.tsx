import type { LucideIcon } from "lucide-react";

interface RecordsEmptyProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const RecordsEmpty = ({ icon: Icon, title, description }: RecordsEmptyProps) => (
  <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center gap-3 text-center">
    <div className="h-14 w-14 rounded-full bg-blue-50 flex items-center justify-center">
      <Icon className="h-7 w-7 text-primary" />
    </div>
    <p className="font-semibold text-foreground">{title}</p>
    <p className="text-sm text-muted-foreground max-w-md">{description}</p>
  </div>
);
