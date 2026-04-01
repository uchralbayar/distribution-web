export const TransportConstants = {
  texts: {
    list: {
      breadcrumb: "Тээврийн хэрэгсэл",
      title: "Тээврийн хэрэгслийн жагсаалт",
      description: "Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.",
      filters: {
        searchTerm: "Дугаараар хайх",
        includeDeleted: "Устгасныг харах эсэх",
      },
    },
    detail: {
      title: "Тээврийн хэрэгслийн дэлгэрэнгүй мэдээлэл",
      header: {
        title: "Ерөнхий мэдээлэл",
        description: "Тээврийн хэрэгслийн ерөнхий мэдээлэл.",
      },
    },
    create: {
      trigger: "Шинэ салбар үүсгэх",
      sheetTitle: "Шинэ салбар үүсгэх",
      sheetDescription: "Энд шинэ тээврийн хэрэгслийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Тээврийн хэрэгсэл амжилттай үүслээ",
    },
    edit: {
      sheetTitle: "Тээврийн хэрэгсэл засах",
      sheetDescription:
        "Энд тээврийн хэрэгслийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Тээврийн хэрэгсэл амжилттай шинэчлэгдлээ",
    },
    delete: {
      dialogTitle: "Тээврийн хэрэгсэл устгах",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> тээврийн хэрэгслийг устгахдаа итгэлтэй
          байна уу?
        </p>
      ),
      successMessage: "Тээврийн хэрэгсэл амжилттай устлаа",
    },
    restore: {
      dialogTitle: "Устгасан салбар сэргээх",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> тээврийн хэрэгслийг сэргээхдээ итгэлтэй
          байна уу?
        </p>
      ),
      successMessage: "Тээврийн хэрэгсэл амжилттай сэргэлээ",
    },
  },

  ui: {
    pageSize: 20,
    defaultSort: "name",
    defaultColumnVisibility: {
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
