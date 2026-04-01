export const OrderConstants = {
  texts: {
    list: {
      breadcrumb: "Захиалга",
      title: "Захиалгын жагсаалт",
      description: "Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.",
      filters: {
        searchTerm: "Дугаар, утсаар хайх",
        includeDeleted: "Устгасныг харах эсэх",
      },
    },
    detail: {
      title: "Захиалгын дэлгэрэнгүй мэдээлэл",
      header: {
        title: "Ерөнхий мэдээлэл",
        description: "Захиалгын ерөнхий мэдээлэл.",
      },
    },
    create: {
      trigger: "Шинэ захиалга үүсгэх",
      sheetTitle: "Шинэ захиалга үүсгэх",
      sheetDescription: "Энд шинэ захиалгын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Захиалга амжилттай үүслээ",
    },
    edit: {
      sheetTitle: "Захиалга засварлах",
      sheetDescription: "Энд захиалгын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Захиалга амжилттай шинэчлэгдлээ",
    },
    delete: {
      dialogTitle: "Захиалга устгах",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> устгахдаа итгэлтэй байна уу?
        </p>
      ),
      successMessage: "Захиалга амжилттай устлаа",
    },
    restore: {
      dialogTitle: "Устгасан захиалга сэргээх",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> сэргээхдээ итгэлтэй байна уу?
        </p>
      ),
      successMessage: "Захиалга амжилттай сэргэлээ",
    },
  },

  ui: {
    pageSize: 20,
    defaultSort: "name",
    defaultColumnVisibility: {
      "Нөөц талбар 1": false,
      "Нөөц талбар 2": false,
      "Нөөц талбар 3": false,
      "External ID": false,
      "Шууд бараа бэлтгэсэн болох эсэх": false,
      "Нийт тоо хэмжээ": false,
      "Нийт барааны тоо": false,
      "Үүсгэсэн огноо": false,
      "Зассан хэрэглэгч": false,
      "Зассан огноо": false,
      isDeleted: false,
      "Устгасан шалтгаан": false,
      "Устгасан хэрэглэгч": false,
      "Устгасан огноо": false,
    },
  },
}
