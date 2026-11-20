import { Link } from "react-router-dom";
import { Award } from "lucide-react";

import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { FeeLockedReportCard } from "@/components/results/FeeLockedReportCard";
import { ReportCardDetail } from "@/components/results/ReportCardDetail";
import { Button } from "@/components/ui/Button";
import { useDownloadReportCards } from "@/hooks/useDownloadReportCards";
import { useMyReportCards } from "@/hooks/useMyReportCards";
import { FEES_ROUTE } from "@/lib/fees";
import { reportCardFileName } from "@/lib/results";
import type { ReportCard } from "@/types/result";

const MyResultsPage = () => {
  const { data: cards, isLoading, isError } = useMyReportCards();
  const { one } = useDownloadReportCards();
  const download = (card: ReportCard): void => one.mutate({ reportId: card.id, fileName: reportCardFileName(card) });

  return (
    <div className="space-y-5">
      <PageHeader title="My results" description="Your published report cards, newest first." className="mb-0" />
      {isLoading && <Skeleton className="h-96 w-full" />}
      {isError && <p className="text-sm text-destructive">Your results could not be loaded. Please try again.</p>}
      {cards && cards.length === 0 && (
        <EmptyState icon={Award} title="No results yet" description="Your report card appears here once your school publishes it." />
      )}
      {cards?.map((card) =>
        card.feeLock ? (
          <FeeLockedReportCard
            key={card.id}
            card={card}
            payAction={<Button asChild><Link to={FEES_ROUTE.MINE}>See my fees</Link></Button>}
          />
        ) : (
          <ReportCardDetail key={card.id} card={card} onDownload={download} isDownloading={one.isPending} />
        ),
      )}
    </div>
  );
};

export default MyResultsPage;
