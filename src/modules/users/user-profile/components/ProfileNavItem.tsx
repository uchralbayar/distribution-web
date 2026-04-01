import { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface IProps {
  title: string
  href: string
  Icon: LucideIcon
}

const ProfileNavItem: React.FC<IProps> = ({ title, href, Icon }) => {
  return (
    <Link href={href}>
      <li className='flex gap-2 px-5 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700'>
        <Icon className='w-5 h-5' />
        <span>{title}</span>
      </li>
    </Link>
  )
}

export default ProfileNavItem
