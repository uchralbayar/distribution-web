import DashboardInfoCount from "@/modules/notifications/dashboards/components/dashboard-info-count"

const InfoDefaultPage = async () => {
  return (
    <>
      <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">Лавлах</h1>
      <div className="pb-12 pt-8">
        <DashboardInfoCount />
      </div>
    </>
  )
}

export default InfoDefaultPage
