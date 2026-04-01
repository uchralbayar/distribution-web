import { toISO } from "@/lib/date-range"
import { NavItemWithChildren, SidebarNavItem } from "@/types/nav"

interface DocsConfig {
  mainNav: NavItemWithChildren[]
  sidebarNav: {
    infos: SidebarNavItem[]
    monitoring: SidebarNavItem[]
  }
}

const today = toISO(Date.now())

export const docsConfig: DocsConfig = {
  mainNav: [
    {
      title: "Захиалга",
      href: "/orders",
    },
    {
      title: "Бараа гаргах, хүлээн авах",
      items: [
        {
          title: "Бараа гаргалтын жагсаалт",
          label:
            "Захиалгын барааны мэдээлэлд бэлтгэх байршил тохируулсанаар, тухайн бэлтгэх байршлаас гаргах бараа гаргалт үүснэ.",
          href: "/goods-issues",
        },
        {
          title: "Бараа хүлээн авалтын жагсаалт",
          label:
            "Байршил хооронд хөдөлгөөн хийгдэж бaйгаа бол хүлээн авах байршил дээр бараа хүлээж авах хүлээн авалт үүснэ.",
          href: "/goods-receipts",
        },
      ],
    },
    {
      title: "Пакеж",
      href: "/packages",
    },
    {
      title: "Түгээлт",
      items: [
        {
          title: "Түгээлтийн жагсаалт",
          label: "Түгээлт үүсгэж, хүргэлт хийгдэх пакежуудыг хуваарилана. Ачилт, хүргэлтийг удирдана уу.",
          href: "/distributes",
        },
        {
          title: "Ачилтын жагсаалт",
          label:
            "Түгээлтэд пакеж хуваарилаж дуусахад, хуваарилагдсан пакежын мэдээлэл дээр үндэслэж бараа бэлтгэсэн байршил тус бүрээс ачих ачилтууд үүснэ.",
          href: "/shipments",
        },
        {
          title: "Хүргэлтийн жагсаалт",
          label:
            "Түгээлтэд пакеж хуваарилаж дуусахад, хуваарилагдсан пакежын мэдээлэл дээр үндэслэж захиалга тус бүрт хүргэх хүргэлтүүд үүснэ.",
          href: "/deliveries",
        },
      ],
    },
    {
      title: "Тооцоо",
      items: [
        {
          title: "Тээврийн тооцооны жагсаалт",
          label:
            "Тээврийн тооцоо үүсгэж, тооцоо хийгдэх түгээлтүүдийг хуваарилана. Хуваарилагдсан түгээлтүүдийн тооцоог бодож, нэхэмжлэх үүсгэнэ.",
          href: "/calculations",
        },
        {
          title: "Нэхэмжлэхийн жагсаалт",
          label: "Үүссэн тээврийн тооцооны нэхэмжлэхийг хянаж, зөвшөөрнө.",
          href: "/invoices",
        },
        {
          title: "Байршил хоорондын зай",
          label: "Тээврийн тооцоо бодоход ашиглагдана.",
          href: "/storage-distances",
        },
        {
          title: "Тээврийн тариф",
          label: "Тээврийн тооцоо бодоход ашиглагдана.",
          href: "/transport-prices",
        },
      ],
    },
    {
      title: "Интеграци",
      items: [
        {
          title: "Худалдан авалтын захиалга",
          href: "/integrations/purchase-orders",
          label: "SAP системтэй интеграци хийх зориулалттай.",
        },
        {
          title: "Компани хоорондын худалдан авалтын захиалга",
          href: "/integrations/outbound-deliveries",
          label: "SAP системтэй интеграци хийх зориулалттай.",
        },
        {
          title: "Борлуулалтын захиалга",
          href: "/integrations/sale-orders",
          label: "SAP системтэй интеграци хийх зориулалттай.",
        },
        {
          title: "Хөдөлгөөн",
          href: "/integrations/movements",
          label: "Номин, SAP системтэй интеграци хийх зориулалттай.",
        },
      ],
    },
    {
      title: "Лавлах",
      href: "/infos",
      sidebarNavKey: "infos",
    },
    {
      title: "Тайлан",
      href: "/reports",
    },
    {
      title: "Хяналт",
      href: "/monitoring",
      sidebarNavKey: "monitoring",
    },
  ],
  sidebarNav: {
    infos: [
      {
        title: "Байгууллага",
        items: [
          {
            title: "Компани",
            href: "/infos/companies",
            items: [],
          },
          {
            title: "Салбар",
            href: "/infos/divisions",
            items: [],
          },
          {
            title: "Барааны байршил",
            href: "/infos/storages",
            items: [],
          },
        ],
      },
      {
        title: "Ажилчид",
        items: [
          {
            title: "Ажилтан",
            href: "/infos/employees",
            items: [],
          },
          {
            title: "Хэрэглэгч",
            href: "/infos/users",
            items: [],
          },
          {
            title: "Нярав",
            href: "/infos/storemans",
            items: [],
          },
        ],
      },
      {
        title: "Бараа бүтээгдэхүүн",
        items: [
          {
            title: "Ангилал",
            href: "/infos/categories",
            items: [],
          },
          {
            title: "Бараа",
            href: "/infos/products",
            items: [],
          },
          {
            title: "Баркод",
            href: "/infos/barcodes",
            items: [],
          },
          {
            title: "Бренд",
            href: "/infos/brands",
            items: [],
          },
          {
            title: "Бүлэг",
            href: "/infos/product-groups",
            items: [],
          },
        ],
      },
      {
        title: "Тээврийн хэрэгсэл",
        items: [
          {
            title: "Тээврийн хэрэгсэл",
            href: "/infos/transports",
            items: [],
          },
          {
            title: "Тээврийн хэрэгслийн төрөл",
            href: "/infos/transport-models",
            items: [],
          },
        ],
      },
      {
        title: "Харилцагч",
        items: [
          {
            title: "Харилцагч",
            href: "/infos/customers",
            items: [],
          },
          {
            title: "Харилцагчийн бүлэг",
            href: "/infos/customer-groups",
            items: [],
          },
          {
            title: "Харилцагчийн байршил",
            href: "/infos/points",
            items: [],
          },
          {
            title: "Бүсчлэл",
            href: "/infos/regions",
            items: [],
          },
          // {
          //   title: "Байршил",
          //   href: "/infos/locations",
          //   items: [],
          // },
        ],
      },
    ],
    monitoring: [
      {
        title: "Модулиуд",
        items: [
          {
            title: "Захиалгын модуль",
            href: `/monitoring/3?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Бараа материалын модуль",
            href: `/monitoring/4?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Пакежийн модуль",
            href: `/monitoring/5?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Түгээлтийн модуль",
            href: `/monitoring/6?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Тооцооллын модуль",
            href: `/monitoring/7?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Хэрэглэгчийн модуль",
            href: `/monitoring/2?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Мастер дата модуль",
            href: `/monitoring/1?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Интеграци оролтийн модуль",
            href: `/monitoring/0?begin_date=${today}&end_date=${today}`,
          },
          {
            title: "Интеграци гаралтын модуль",
            href: `/monitoring/8?begin_date=${today}&end_date=${today}`,
          },
        ],
      },
    ],
  },
}
