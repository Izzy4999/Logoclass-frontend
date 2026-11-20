import { Panel, PanelHeader } from "@/components/ui/Panel";
import type { ImportCheck } from "@/types/import";

export const ImportPreviewTable = ({ check }: { check: ImportCheck }) => {
  const columns = Object.keys(check.preview[0] ?? {});
  return (
    <Panel>
      <PanelHeader
        title="Preview"
        description={`The first ${check.preview.length} of ${check.totalRows.toLocaleString()} rows, as read from the file.`}
      />
      <div className="mt-4 overflow-x-auto border-t border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/60 text-[13px] text-muted-foreground">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="whitespace-nowrap px-4 py-2.5 font-medium">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {check.preview.map((row, index) => (
              <tr key={index}>
                {columns.map((column) => (
                  <td key={column} className="max-w-[220px] truncate whitespace-nowrap px-4 py-2.5">{row[column]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
};
