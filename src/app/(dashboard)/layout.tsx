import { SiteFooter } from "@/components/site-footer"
import SiteHeader from "@/components/site-header"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <>
      <SiteHeader />
      <div className="flex-1 bg-gray-50 dark:bg-black">
        <div className="container relative py-4">{children}</div>
      </div>
      {/* <SiteFooter /> */}
    </>
  )
}
