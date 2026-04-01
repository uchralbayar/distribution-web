"use client"

import useGetRegions from "../hooks/useGetRegions"
import NewRegionForm from "./forms/NewRegionForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Loader2, Plus } from "lucide-react"
import React, { useState } from "react"

const NewRegionButton = () => {
  const [open, setOpen] = useState<boolean>(false)
  const [isCreating, setIsCreating] = useState<boolean>(false)
  const { refetch } = useGetRegions()

  return (
    <>
      {isCreating ? (
        <div className="flex items-center gap-2 hover:text-blue-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Шинэ бүсчлэл бүртгэх</span>
        </div>
      ) : (
        <div
          className="flex cursor-pointer items-center gap-2 hover:text-blue-600"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-5 w-5" />
          <span>Шинэ бүсчлэл бүртгэх</span>
        </div>
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Шинэ бүсчлэл бүртгэх</SheetTitle>
            <SheetDescription>
              Энд шинэ бүсчлэлийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <NewRegionForm
            onCreating={(value) => setIsCreating(value)}
            onRegionCreated={() => {
              setOpen(false)
              refetch()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="NewRegionForm" disabled={isCreating}>
              {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default NewRegionButton
