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
          <CardTitle className="text-sm font-medium">الأسبوع الحالي</CardTitle>
          <CalendarDays className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">الأسبوع {userProgress.currentWeek}</div>
          <p className="text-xs text-muted-foreground">استمر في عملك الرائع!</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">المحاضرات المكتملة</CardTitle>
          <BookCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {userProgress.lecturesCompleted} / {userProgress.totalLectures}
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            اكتمل {userProgress.completedPercentage}% من دورتك.
          </p>
          <Progress value={userProgress.completedPercentage} aria-label={`اكتمل ${userProgress.completedPercentage}%`} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">الهدف التالي</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">إكمال اختبار الأسبوع 8</div>
          <p className="text-xs text-muted-foreground">افتح وحدة الشعر المتقدمة.</p>
        </CardContent>
      </Card>
    </div>
  );
}
