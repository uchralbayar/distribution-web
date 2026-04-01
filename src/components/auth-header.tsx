import React from 'react'
import { siteConfig } from '@/config/site'
import { Icons } from './icons'
import { ThemeToggle } from './theme-toggle'

const AuthHeader = () => {
  return (
    <header className="sticky top-0 z-40 w-full bg-background">
      <div className="flex h-16 px-10 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <div className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6" />
            <span className="font-bold">
              {siteConfig.name}
            </span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default AuthHeader
