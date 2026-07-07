import { AIPlanner } from '../components/AIPlanner'
import { DailySummary } from '../components/DailySummary'
import { Greeting } from '../components/Greeting'
import { QuickActions } from '../components/QuickActions'
import { RadarComercial } from '../components/RadarComercial'
import { RecentActivity } from '../components/RecentActivity'
import { UpcomingVisits } from '../components/UpcomingVisits'

export function Dashboard() {
  return (
    <div className="grid grid-cols-1 gap-6 p-6 xl:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-8">
        <Greeting />
        <RadarComercial />
        <QuickActions />
        <RecentActivity />
      </div>

      <div className="flex flex-col gap-4">
        <AIPlanner />
        <DailySummary />
        <UpcomingVisits />
      </div>
    </div>
  )
}
