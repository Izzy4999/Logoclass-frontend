import { z } from "zod";

import { CSV_EXTENSION, formatBytes, IMPORT_LIMITS } from "@/lib/imports";

export const importFileSchema = z.object({
  files: z
    .custom<FileList>((value) => value instanceof FileList, "Choose a CSV file")
    .refine((files) => files.length === 1, "Choose a CSV file")
    .refine((files) => CSV_EXTENSION.test(files[0]?.name ?? ""), "Only .csv files can be imported")
    .refine((files) => (files[0]?.size ?? 0) > 0, "The file is empty")
    .refine(
      (files) => (files[0]?.size ?? 0) <= IMPORT_LIMITS.MAX_FILE_BYTES,
      `The file must be at most ${formatBytes(IMPORT_LIMITS.MAX_FILE_BYTES)}`,
    ),
});
export type ImportFileForm = z.infer<typeof importFileSchema>;
