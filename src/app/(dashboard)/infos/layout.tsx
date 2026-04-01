"use client"

import "@/styles/globals.css"
import { DocsSidebarNav } from "@/components/sidebar-nav"
import { ScrollArea } from "@/components/ui/scroll-area"
import { docsConfig } from "@/config/docs"

interface InfoLayoutProps {
  children: React.ReactNode
}

export default function InfoLayout({ children }: InfoLayoutProps) {
  return (
    <div className="container flex-1 items-start lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-10">
      <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 lg:sticky lg:block">
        <ScrollArea className="h-full pr-6">
          <DocsSidebarNav items={docsConfig.sidebarNav.infos} />
        </ScrollArea>
      </aside>
      <main>
        <div className="mx-auto w-full min-w-0">{children}</div>
      </main>
    </div>
  )
}
