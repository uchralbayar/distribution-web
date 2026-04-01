import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PlusCircle } from "lucide-react"
import Link from "next/link"
import React from "react"

interface CreateDropdownButtonProps {
  text: string
  menus: CreateDropdownButtonMenu[]
}

export interface CreateDropdownButtonMenu {
  text: string
  href: string
}

export const CreateDropdownButton: React.FC<CreateDropdownButtonProps> = ({ text, menus }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <PlusCircle className="mr-1 h-4 w-4" />
          <span>{text}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {menus.map((menu, index) => (
          <Link key={index} href={menu.href}>
            <DropdownMenuItem>{menu.text}</DropdownMenuItem>
          </Link>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
