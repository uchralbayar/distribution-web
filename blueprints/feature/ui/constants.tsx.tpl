export const __Entity__Constants = {
  texts: {
    list: {
      breadcrumb: "__Entity__",
      title: "__Entity__-ийн жагсаалт",
      description: "Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.",
      filters: {
        searchTerm: "Код, нэрээр хайх",
        includeDeleted: "Устгасныг харах эсэх",
      },
    },
    detail: {
      title: "__Entity__-ийн дэлгэрэнгүй мэдээлэл",
      header: {
        title: "Ерөнхий мэдээлэл",
        description: "__Entity__-ийн ерөнхий мэдээлэл.",
      },
    },
    create: {
      trigger: "Шинэ __entity_singular__ үүсгэх",
      sheetTitle: "Шинэ __entity_singular__ үүсгэх",
      sheetDescription:
        "Энд шинэ __entity_singular__-ийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "__Entity__ амжилттай үүслээ",
    },
    edit: {
      sheetTitle: "__Entity__ засварлах",
      sheetDescription:
        "Энд __entity_singular__-ийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "__Entity__ амжилттай шинэчлэгдлээ",
    },
    delete: {
      dialogTitle: "__Entity__ устгах",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> устгахдаа итгэлтэй байна уу?
        </p>
      ),
      successMessage: "__Entity__ амжилттай устлаа",
    },
    restore: {
      dialogTitle: "Устгасан __entity_singular__ сэргээх",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> сэргээхдээ итгэлтэй байна уу?
        </p>
      ),
      successMessage: "__Entity__ амжилттай сэргэлээ",
    },
  },

  ui: {
    pageSize: 20,
    defaultSort: "name",
    defaultColumnVisibility: {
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
