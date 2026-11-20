import { Award } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { ReportCardDetail } from "@/components/results/ReportCardDetail";
import { useChildReportCards, useDownloadChildReportCard } from "@/hooks/useChildReportCards";
import { reportCardFileName } from "@/lib/results";
import type { ParentChild } from "@/types/guardian";
import type { ReportCard } from "@/types/result";

interface ChildResultsPanelProps {
  child: ParentChild;
}

export const ChildResultsPanel = ({ child }: ChildResultsPanelProps) => {
  const { data: cards, isLoading, isError } = useChildReportCards(child.studentId);
  const download = useDownloadChildReportCard(child.studentId);
  const downloadCard = (card: ReportCard): void =>
    download.mutate({ reportId: card.id, fileName: `${child.firstName} ${child.lastName} ${reportCardFileName(card)}` });

  if (isLoading) return <Skeleton className="h-96 w-full" />;
  if (isError) return <p className="text-sm text-destructive">Results could not be loaded. Please try again.</p>;
  if (!cards || cards.length === 0) {
    return <EmptyState icon={Award} title="No results yet" description={`${child.firstName}'s report card appears here once the school publishes it.`} />;
  }

  return (
    <div className="space-y-6">
      {cards.map((card) => (
        <ReportCardDetail key={card.id} card={card} onDownload={downloadCard} isDownloading={download.isPending} />
      ))}
    </div>
  );
};
