import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileSearch } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { inputClass } from "@/lib/form-styles";
import { IMPORT_FILE_ACCEPT } from "@/lib/imports";
import { importFileSchema, type ImportFileForm } from "@/schemas/import";

interface ImportUploadFormProps {
  isChecking: boolean;
  onCheck: (file: File) => void;
}

export const ImportUploadForm = ({ isChecking, onCheck }: ImportUploadFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ImportFileForm>({
    resolver: zodResolver(importFileSchema),
  });
  const submit = ({ files }: ImportFileForm): void => onCheck(files[0]);

  return (
    <Panel>
      <PanelHeader title="2. Check the file" description="Nothing is saved yet. Every row is checked and each problem is listed by line." />
      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-3 px-5 pb-5 pt-4 sm:flex-row sm:items-start sm:px-6" noValidate>
        <div className="flex-1">
          <label htmlFor="import-file" className="text-[13px] font-medium text-foreground">Filled-in template (.xlsx or .csv)</label>
          <input
            id="import-file"
            type="file"
            accept={IMPORT_FILE_ACCEPT}
            aria-invalid={Boolean(errors.files)}
            aria-describedby={errors.files ? "import-file-error" : undefined}
            className={`${inputClass(Boolean(errors.files))} file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-[13px] file:font-semibold file:text-foreground`}
            {...register("files")}
          />
          {errors.files && <p id="import-file-error" className="mt-1 text-xs text-destructive">{errors.files.message}</p>}
        </div>
        <Button type="submit" className="sm:mt-6" disabled={isChecking}>
          <FileSearch aria-hidden="true" /> {isChecking ? "Checking…" : "Check file"}
        </Button>
      </form>
    </Panel>
  );
};
