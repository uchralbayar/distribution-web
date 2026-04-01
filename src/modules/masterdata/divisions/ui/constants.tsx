export const DivisionConstants = {
  texts: {
    list: {
      breadcrumb: "Салбар",
      title: "Салбарын жагсаалт",
      description: "Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.",
      filters: {
        searchTerm: "Код, нэрээр хайх",
        includeDeleted: "Устгасныг харах эсэх",
      },
    },
    detail: {
      title: "Салбарын дэлгэрэнгүй мэдээлэл",
      header: {
        title: "Ерөнхий мэдээлэл",
        description: "Салбарын ерөнхий мэдээлэл.",
      },
    },
    create: {
      trigger: "Шинэ салбар үүсгэх",
      sheetTitle: "Шинэ салбар үүсгэх",
      sheetDescription: "Энд шинэ салбарын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Салбар амжилттай үүслээ",
    },
    edit: {
      sheetTitle: "Салбар засах",
      sheetDescription: "Энд салбарын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Салбар амжилттай шинэчлэгдлээ",
    },
    delete: {
      dialogTitle: "Салбар устгах",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> салбарыг устгахдаа итгэлтэй байна уу?
        </p>
      ),
      successMessage: "Салбар амжилттай устлаа",
    },
    restore: {
      dialogTitle: "Устгасан салбар сэргээх",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> салбарыг сэргээхдээ итгэлтэй байна уу?
        </p>
      ),
      successMessage: "Салбар амжилттай сэргэлээ",
    },
  },

  ui: {
    pageSize: 20,
    defaultSort: "name",
    defaultColumnVisibility: {
      "Нөөц талбар 1": false,
      "Нөөц талбар 2": false,
      "Нөөц талбар 3": false,
      byIntegration: false,
      "Үүсгэсэн хэрэглэгч": false,
      "Үүсгэсэн огноо": false,
      "Зассан хэрэглэгч": false,
      "Зассан огноо": false,
      isDeleted: false,
      "Устгасан хэрэглэгч": false,
      "Устгасан огноо": false,
    },
  },
}
