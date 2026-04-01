import { InvoiceColumns } from "./invoice-columns"
import { InvoiceResponse } from "./invoice-schema"
import { DataList } from "@/components/data-list"
import React from "react"

interface IProps {
  data: InvoiceResponse[]
}

const InvoiceList: React.FC<IProps> = ({ data }) => {
  return (
    <DataList
      data={data}
      columns={InvoiceColumns}
      searchPlaceholder={"Дугаараар хайх..."}
      searchColumnId={"Нэхэмжлэхийн дугаар"}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
    />
  )
}

export default InvoiceList
