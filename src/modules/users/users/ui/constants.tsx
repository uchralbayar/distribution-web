export const UserConstants = {
  texts: {
    list: {
      breadcrumb: "Хэрэглэгч",
      title: "Хэрэглэгчийн жагсаалт",
      description: "Дээрх хайлтын үр дүнг энд жагсаалтаар харуулав.",
      filters: {
        searchTerm: "Код, нэрээр хайх",
        includeDeleted: "Устгасныг харах эсэх",
      },
    },
    detail: {
      title: "Хэрэглэгчийн дэлгэрэнгүй мэдээлэл",
      header: {
        title: "Ерөнхий мэдээлэл",
        description: "Хэрэглэгчийн ерөнхий мэдээлэл.",
      },
    },
    create: {
      trigger: "Шинэ хэрэглэгч үүсгэх",
      sheetTitle: "Шинэ хэрэглэгч үүсгэх",
      sheetDescription: "Энд шинэ хэрэглэгчийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Хэрэглэгч амжилттай үүслээ",
    },
    edit: {
      sheetTitle: "Хэрэглэгч засах",
      sheetDescription: "Энд хэрэглэгчийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай.",
      successMessage: "Хэрэглэгч амжилттай шинэчлэгдлээ",
    },
    delete: {
      dialogTitle: "Хэрэглэгч устгах",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> хэрэглэгчийг устгахдаа итгэлтэй байна
          уу?
        </p>
      ),
      successMessage: "Хэрэглэгч амжилттай устлаа",
    },
    restore: {
      dialogTitle: "Устгасан хэрэглэгч сэргээх",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> хэрэглэгчийг сэргээхдээ итгэлтэй байна
          уу?
        </p>
      ),
      successMessage: "Хэрэглэгч амжилттай сэргэлээ",
    },
    createOtp: {
      dialogTitle: "OTP үүсгэх",
      confirmMessage: (highlight: string) => (
        <p>
          Та <span className="text-lg font-bold">{highlight}</span> хэрэглэгчийн OTP үүсгэхдээ итгэлтэй
          байна уу?
        </p>
      ),
      successMessage: "OTP амжилттай үүслээ",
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
