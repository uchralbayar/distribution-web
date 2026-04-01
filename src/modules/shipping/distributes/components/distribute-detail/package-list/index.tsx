import { PackageColumns } from "./package-columns"
import { PackageResponse } from "./package-schema"
import { DataList } from "@/components/data-list"

interface IProps {
  data: PackageResponse[]
}

const PackageList: React.FC<IProps> = ({ data }) => {
  return (
    <DataList
      data={data}
      columns={PackageColumns}
      searchPlaceholder={"Пакежийн дугаараар хайх..."}
      searchColumnId={"Пакежийн дугаар"}
      searchPlaceholderClassName="xl-[200px]"
      defaultColumnVisibility={{
        "Захиалгын дугаар": false,
        "Бараа гаргалтын дугаар": false,
        "Товч мэдээлэл": false,
        "Ачилтын дугаар": false,
        "Хүргэлтийн дугаар": false,
        "Аймаг, нийслэл": false,
        "Сум, дүүрэг": false,
        "Нийт жин (кг)": true,
        "Нийт эзлэхүүн (м3)": true,
        "Барааны тоо": false,
        "Нийт тоо хэмжээ": false,
        "Нийт буцаасан тоо хэмжээ": false,
      }}
    />
  )
}

export default PackageList
