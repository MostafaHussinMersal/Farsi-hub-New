import { CourseTracker } from '@/components/course-tracker';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome Back!</h1>
        <p className="text-muted-foreground">Here's a summary of your progress and what's next.</p>
      </div>
      <CourseTracker />
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline">Quick Access</h2>
        <p className="text-muted-foreground">Jump back into your learning.</p>
        {/* Placeholder for quick access cards */}
      </div>
    </div>
  );
}
