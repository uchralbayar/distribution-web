import InfoBreadcrumb from "../breadcrumb"
import NewRegionButton from "@/features/regions/components/NewRegionButton"
import RegionList from "@/features/regions/components/RegionList"

const CompaniesPage = async () => {
  return (
    <>
      <InfoBreadcrumb currentTitle="Бүсчлэл" />
      <div className="flex justify-between space-y-2">
        <h1 className="scroll-m-20 text-2xl font-bold tracking-tight">Бүсчлэлийн мэдээлэл</h1>
        <NewRegionButton />
      </div>
      <div className="pb-10 pt-6">
        <RegionList />
      </div>
    </>
  )
}

export default CompaniesPage
