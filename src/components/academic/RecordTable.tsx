import type { ReactNode } from "react";

interface RecordTableProps {
  headings: string[];
  children: ReactNode;
}

/** The table frame every admin list screen uses. */
export const RecordTable = ({ headings, children }: RecordTableProps) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
    <table className="w-full text-sm">
      <thead className="bg-slate-50 border-b border-slate-200">
        <tr>
          {headings.map((heading) => (
            <th key={heading} scope="col" className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wide whitespace-nowrap">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">{children}</tbody>
    </table>
  </div>
);
