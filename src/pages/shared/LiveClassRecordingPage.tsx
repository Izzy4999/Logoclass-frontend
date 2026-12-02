import { Link, useParams } from "react-router-dom";

import PageHeader from "@/components/shared/PageHeader";
import { ClassRecordingPanel } from "@/components/live-classes/ClassRecordingPanel";

const LiveClassRecordingPage = () => {
  const { id = "" } = useParams<{ id: string }>();
  return (
    <div className="p-6 max-w-4xl">
      <PageHeader
        title="Class recording"
        description="Replay a finished live class"
        action={
          <Link to="/live-classes" className="text-sm font-medium text-primary hover:underline">
            Back to live classes
          </Link>
        }
      />
      <ClassRecordingPanel liveClassId={id} />
    </div>
  );
};

export default LiveClassRecordingPage;
