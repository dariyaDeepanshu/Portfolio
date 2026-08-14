import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line p-10 text-center sm:p-14">
      <Icon size={22} className="mx-auto text-muted" />
      <p className="font-display mt-4 text-lg font-semibold">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{description}</p>
    </div>
  );
}
