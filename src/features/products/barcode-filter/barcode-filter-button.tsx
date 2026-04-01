import BarcodeFilterList from "."
import { BarcodeFilterResponse } from "./barcode-filter-schema"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import React, { useState } from "react"

interface IProps {
  onItemAddedResponse: (barcode: BarcodeFilterResponse) => void
  name?: string
}

const BarcodeFilterButton: React.FC<IProps> = ({ onItemAddedResponse, name }) => {
  const [open, setOpen] = useState(false)
  const [barcode, setBarcode] = useState<BarcodeFilterResponse>()

  return (
    <>
      <Input
        className="col-span-3"
        placeholder="Сонгоно уу..."
        defaultValue={name}
        value={barcode?.productName}
        onClick={() => setOpen(true)}
      />
      <Dialog open={open} onOpenChange={(value) => setOpen(value)}>
        <DialogContent className="h-5/6 w-7/12 overflow-auto">
          <DialogHeader>
            <DialogTitle>Баркодын мэдээлэл</DialogTitle>
            <DialogDescription>
              Энд шинэ баркодын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </DialogDescription>
          </DialogHeader>
          <BarcodeFilterList
            onItemAddedResponse={(barcode) => {
              setBarcode(barcode)
              onItemAddedResponse(barcode)
              setOpen(false)
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default BarcodeFilterButton
