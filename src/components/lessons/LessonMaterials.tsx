import { useRef, useState, type DragEvent } from "react";
import { Clock, UploadCloud, X } from "lucide-react";

import { FileTypeIcon } from "@/components/lessons/FileTypeIcon";
import { CARD } from "@/lib/form-styles";
import { LESSON_FILE_ACCEPT, filesToStaged, formatBytes } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import type { StagedFile } from "@/types/lesson";

interface LessonMaterialsProps {
  staged: StagedFile[];
  onChange: (next: StagedFile[]) => void;
}

/** Files are only staged here; they upload in the background once the lesson is saved. */
export const LessonMaterials = ({ staged, onChange }: LessonMaterialsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const add = (files: FileList | null): void => {
    if (files) onChange([...staged, ...filesToStaged(files)]);
  };
  const onDrop = (event: DragEvent): void => {
    event.preventDefault();
    setIsDragging(false);
    add(event.dataTransfer.files);
  };
  const onDragOver = (event: DragEvent): void => {
    event.preventDefault();
    setIsDragging(true);
  };

  return (
    <div className={cn(CARD, "p-6")}>
      <h3 className="text-sm font-semibold text-foreground mb-1">Materials</h3>
      <p className="text-xs text-muted-foreground mb-4">
        Add files below. They upload in the background after you click Save — you can navigate away freely.
      </p>

      <button
        type="button"
        onDragOver={onDragOver}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "w-full border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-2 cursor-pointer transition-colors",
          isDragging ? "border-primary bg-blue-50" : "border-slate-200 hover:border-primary/50 hover:bg-slate-50",
        )}
      >
        <UploadCloud className={cn("h-8 w-8", isDragging ? "text-primary" : "text-slate-400")} />
        <span className="text-sm font-medium text-foreground">{isDragging ? "Drop files here" : "Drag & drop or click to select"}</span>
        <span className="text-xs text-muted-foreground">PDF · Word · PowerPoint · Excel · Video (up to 500 MB each)</span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        accept={LESSON_FILE_ACCEPT}
        onChange={(event) => {
          add(event.target.files);
          event.target.value = "";
        }}
      />

      {staged.length > 0 && (
        <ul className="mt-4 space-y-2">
          {staged.map((item) => (
            <li key={item.key} className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
              <FileTypeIcon contentType={item.contentType} className={cn("h-4 w-4 shrink-0", item.status === "done" ? "text-primary" : "text-slate-400")} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatBytes(item.size ?? 0)} · {item.status === "done" ? item.contentType : "will upload on save"}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {item.status === "queued" ? (
                  <span title="Pending — will upload on save">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                  </span>
                ) : (
                  <span className="text-xs text-green-600 font-medium">✓</span>
                )}
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => onChange(staged.filter((s) => s.key !== item.key))}
                  className="p-0.5 rounded text-slate-400 hover:text-red-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
