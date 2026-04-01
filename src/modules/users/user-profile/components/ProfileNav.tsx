import ProfileNavItem from "./ProfileNavItem"
import { User2, Key } from "lucide-react"
import React from "react"

const ProfileNav = () => {
  return (
    <nav className="flex items-center justify-between lg:flex-col lg:items-start lg:justify-start">
      <span className="text-lg font-semibold">Профайл</span>
      <ul className="flex py-3 lg:w-72 lg:flex-col lg:border-r">
        <ProfileNavItem
          title="Миний бүртгэл"
          href="/change-avatar"
          Icon={User2}
        />
        <ProfileNavItem
          title="Нууц үг солих"
          href="/change-password"
          Icon={Key}
        />
      </ul>
    </nav>
  )
}

export default ProfileNav
