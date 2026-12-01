import { ExamView } from './ExamView';

export const instant = false;

export default async function ExamPage({
  params,
}: {
  params: Promise<{ examId: string }>;
}) {
  const { examId } = await params;
  return <ExamView examId={examId} />;
}
