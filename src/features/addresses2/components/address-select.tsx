"use client"

import useGetAimags from "../hooks/useGetAimags"
import useGetBags from "../hooks/useGetBags"
import useGetSoums from "../hooks/useGetSoums"
import { AddressType } from "../types/address-type"
import { AimagType } from "../types/aimag-type"
import { BagType } from "../types/bag-type"
import { SoumType } from "../types/soum-type"
import AimagSelect from "./AimagSelect"
import BagSelect from "./BagSelect"
import SoumSelect from "./SoumSelect"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"

interface IProps {
  className?: string
  defaultValue?: AddressType
  onValueChange?: (value: AddressType) => void
}

const AddressSelect: React.FC<IProps> = ({ className, defaultValue, onValueChange }) => {
  const [selectedAimag, setSelectedAimag] = useState<AimagType | undefined>()
  const [selectedSoum, setSelectedSoum] = useState<SoumType | undefined>()
  const [selectedBag, setSelectedBag] = useState<BagType | undefined>()
  const [detail, setDetail] = useState<string>(defaultValue?.detail ?? "")

  const {
    isLoading: isAimagLoading,
    error: aimagError,
    data: aimags,
  } = useGetAimags({
    onDataLoaded: (datas) => {
      setSelectedAimag(datas.find((a) => a.id == defaultValue?.aimagId))
    },
  })

  const {
    isLoading: isSoumLoading,
    error: soumError,
    data: soums,
  } = useGetSoums({
    aimagId: selectedAimag?.id,
    onDataLoaded: (datas) => {
      setSelectedSoum(datas.find((s) => s.id == defaultValue?.soumId))
    },
  })

  const {
    isLoading: isBagLoading,
    error: bagError,
    data: bags,
  } = useGetBags({
    soumId: selectedSoum?.id,
    onDataLoaded: (datas) => {
      setSelectedBag(datas.find((b) => b.id == defaultValue?.bagId))
    },
  })

  useEffect(() => {
    if (!onValueChange || isAimagLoading || isSoumLoading || isBagLoading) {
      return
    }

    onValueChange({ aimagId: selectedAimag?.id, soumId: selectedSoum?.id, bagId: selectedBag?.id, detail })
  }, [selectedAimag, selectedSoum, selectedBag, detail, onValueChange])

  const getDisplayText = () => {
    var displayText = selectedAimag?.name ?? ""
    if (selectedSoum) {
      displayText += (selectedAimag ? ", " : "") + selectedSoum.name
    }
    if (selectedBag) {
      displayText += (selectedAimag || selectedSoum ? ", " : "") + selectedBag.name
    }
    if (detail) {
      displayText += (selectedAimag || selectedSoum || selectedBag ? ", " : "") + detail
    }
    return displayText
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"outline"} className={cn(className, "justify-start")}>
          {getDisplayText()}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>Хаяг</DialogTitle>
          <DialogDescription>Хаягийн мэдээллийг тохируулна уу.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="aimag">Аймаг, нийслэл</Label>
            <AimagSelect
              name="aimag"
              isLoading={isAimagLoading}
              error={aimagError}
              datas={aimags ?? []}
              onValueChange={setSelectedAimag}
              value={selectedAimag?.id}
              className="col-span-2 h-8"
            />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="soum">Сум, дүүрэг</Label>
            <SoumSelect
              name="soum"
              isLoading={isSoumLoading}
              error={soumError}
              datas={soums ?? []}
              onValueChange={setSelectedSoum}
              value={selectedSoum?.id}
              className="col-span-2 h-8"
            />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="bag">Баг, хороо</Label>
            <BagSelect
              name="bag"
              isLoading={isBagLoading}
              error={bagError}
              datas={bags ?? []}
              onValueChange={setSelectedBag}
              value={selectedBag?.id}
              className="col-span-2 h-8"
            />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="detail">Дэлгэрэнгүй</Label>
            <Textarea
              id="detail"
              onChange={(e) => setDetail(e.target.value)}
              value={detail}
              className="col-span-2 h-8"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AddressSelect
