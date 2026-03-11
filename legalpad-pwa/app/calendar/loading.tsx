import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function CalendarLoading() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="h-8 w-32 bg-slate-800 rounded animate-pulse mb-2"></div>
            <div className="h-4 w-64 bg-slate-800 rounded animate-pulse"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-9 w-16 bg-slate-800 rounded animate-pulse"></div>
            <div className="h-9 w-28 bg-slate-800 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Main Calendar Skeleton */}
          <div className="xl:col-span-3">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="h-6 w-32 bg-slate-800 rounded animate-pulse"></div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-slate-800 rounded animate-pulse"></div>
                    <div className="h-8 w-8 bg-slate-800 rounded animate-pulse"></div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Days of week header skeleton */}
                <div className="grid grid-cols-7 gap-0 mb-2">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className="p-2 text-center">
                      <div className="h-4 w-8 bg-slate-800 rounded animate-pulse mx-auto"></div>
                    </div>
                  ))}
                </div>

                {/* Calendar grid skeleton */}
                <div className="grid grid-cols-7 gap-0">
                  {[...Array(35)].map((_, i) => (
                    <div key={i} className="h-24 p-1 border border-slate-800 bg-slate-900">
                      <div className="h-4 w-6 bg-slate-800 rounded animate-pulse mb-2"></div>
                      <div className="space-y-1">
                        <div className="h-3 w-full bg-slate-800 rounded animate-pulse"></div>
                        <div className="h-3 w-3/4 bg-slate-800 rounded animate-pulse"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-6">
            {/* Today's Events Skeleton */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="h-5 w-32 bg-slate-800 rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[...Array(2)].map((_, i) => (
                    <div key={i} className="p-3 bg-slate-800 rounded-lg">
                      <div className="h-4 w-full bg-slate-700 rounded animate-pulse mb-2"></div>
                      <div className="h-3 w-20 bg-slate-700 rounded animate-pulse"></div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events Skeleton */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="h-5 w-36 bg-slate-800 rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-3 bg-slate-800 rounded-lg">
                      <div className="flex justify-between mb-2">
                        <div className="h-4 w-16 bg-slate-700 rounded animate-pulse"></div>
                        <div className="h-4 w-12 bg-slate-700 rounded animate-pulse"></div>
                      </div>
                      <div className="h-4 w-full bg-slate-700 rounded animate-pulse mb-2"></div>
                      <div className="space-y-1">
                        <div className="h-3 w-24 bg-slate-700 rounded animate-pulse"></div>
                        <div className="h-3 w-20 bg-slate-700 rounded animate-pulse"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
