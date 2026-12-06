import { CourseOverviewTab } from './CourseOverviewTab';

export const instant = false;

export default async function AdminCourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return <CourseOverviewTab courseId={courseId} />;
}
