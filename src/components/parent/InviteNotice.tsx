import { CheckCircle2, ShieldAlert } from "lucide-react";

interface InviteNoticeProps {
  tone: "ok" | "error";
  title: string;
  body: string;
}

export const InviteNotice = ({ tone, title, body }: InviteNoticeProps) => (
  <div className="space-y-3 py-4 text-center">
    <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${tone === "ok" ? "bg-emerald-50" : "bg-red-50"}`}>
      {tone === "ok" ? <CheckCircle2 className="h-7 w-7 text-emerald-600" /> : <ShieldAlert className="h-7 w-7 text-red-500" />}
    </div>
    <h1 className="text-xl font-semibold">{title}</h1>
    <p className="text-sm text-muted-foreground">{body}</p>
  </div>
);
