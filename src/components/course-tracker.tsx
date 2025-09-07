'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { userProgress } from '@/lib/placeholder-data';
import { BookCheck, CalendarDays, Target } from 'lucide-react';

export function CourseTracker() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Week</CardTitle>
          <CalendarDays className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Week {userProgress.currentWeek}</div>
          <p className="text-xs text-muted-foreground">Keep up the great work!</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Lectures Completed</CardTitle>
          <BookCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {userProgress.lecturesCompleted} / {userProgress.totalLectures}
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            {userProgress.completedPercentage}% of your course is complete.
          </p>
          <Progress value={userProgress.completedPercentage} aria-label={`${userProgress.completedPercentage}% completed`} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Next Goal</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Complete Week 8 Exam</div>
          <p className="text-xs text-muted-foreground">Unlock the advanced poetry module.</p>
        </CardContent>
      </Card>
    </div>
  );
}
