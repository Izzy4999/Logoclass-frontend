import { Award } from "lucide-react";

import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { ReportCardDetail } from "@/components/results/ReportCardDetail";
import { useMyReportCards } from "@/hooks/useMyReportCards";

const MyResultsPage = () => {
  const { data: cards, isLoading, isError } = useMyReportCards();

  return (
    <div className="space-y-5">
      <PageHeader title="My results" description="Your published report cards, newest first." className="mb-0" />
      {isLoading && <Skeleton className="h-96 w-full" />}
      {isError && <p className="text-sm text-destructive">Your results could not be loaded. Please try again.</p>}
      {cards && cards.length === 0 && (
        <EmptyState icon={Award} title="No results yet" description="Your report card appears here once your school publishes it." />
      )}
      {cards?.map((card) => <ReportCardDetail key={card.id} card={card} />)}
    </div>
  );
};

export default MyResultsPage;
