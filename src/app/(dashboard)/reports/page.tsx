import ReportDashboard from "@/modules/notifications/dashboards/components/report-dashboards/report-dashboard"

const ReportsPage = () => {
  const today = new Date()
  return (
    <main>
      <div className="flex items-center justify-between">
        <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">Тойм мэдээлэл</h1>
        <h2>Тайлант үе : {today.getFullYear()} он</h2>
      </div>
      <div className="space-y-4 pb-10 pt-6">
        <ReportDashboard />
      </div>
    </main>
  )
}

export default ReportsPage
