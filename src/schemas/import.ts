import { z } from "zod";

import { formatBytes, IMPORT_FILE_EXTENSION, IMPORT_LIMITS } from "@/lib/imports";

export const importFileSchema = z.object({
  files: z
    .custom<FileList>((value) => value instanceof FileList, "Choose the filled-in template")
    .refine((files) => files.length === 1, "Choose the filled-in template")
    .refine((files) => IMPORT_FILE_EXTENSION.test(files[0]?.name ?? ""), "Only .xlsx or .csv files can be imported")
    .refine((files) => (files[0]?.size ?? 0) > 0, "The file is empty")
    .refine(
      (files) => (files[0]?.size ?? 0) <= IMPORT_LIMITS.MAX_FILE_BYTES,
      `The file must be at most ${formatBytes(IMPORT_LIMITS.MAX_FILE_BYTES)}`,
    ),
});
export type ImportFileForm = z.infer<typeof importFileSchema>;
