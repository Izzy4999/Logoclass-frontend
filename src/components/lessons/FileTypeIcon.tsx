import { File, FileSpreadsheet, FileText, Film } from "lucide-react";

interface FileTypeIconProps {
  contentType?: string;
  className?: string;
}

export const FileTypeIcon = ({ contentType, className }: FileTypeIconProps) => {
  if (contentType === "VIDEO") return <Film className={className} />;
  if (contentType === "PDF") return <FileText className={className} />;
  if (contentType === "SPREADSHEET") return <FileSpreadsheet className={className} />;
  return <File className={className} />;
};
