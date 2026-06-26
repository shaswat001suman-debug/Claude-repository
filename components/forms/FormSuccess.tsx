import { CheckCircle2 } from "lucide-react";

export function FormSuccess({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-4 p-6 bg-green-950/40 border border-green-600/30 rounded-xl"
    >
      <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-green-100 text-sm leading-relaxed">{message}</p>
    </div>
  );
}
