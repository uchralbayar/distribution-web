Мастер дата модуль — Блюпринт (Feature)

Энэхүү блюпринт нь мастер дата entity‑ийн бүрэн модулийг (data + ui + page) “Divisions” модулийн хэв маягаар хурдан скаффолдоход зориулагдсан. Үүсгэх файлд `__Entity__`, `__Entities__`, `__entity_singular__`, `__entity_plural__` гэх орлуулгын тэмдэгтүүд орсон бөгөөд өөрийн entity‑ийн нэршлээр солиход шууд ажиллана.

1. Орлуулгын тэмдэгтүүд (placeholders)

- **Entity**: PascalCase, ганц тоо (жш: Division)
- **Entities**: PascalCase, олон тоо (жш: Divisions)
- **entity_singular**: kebab‑case, ганц тоо (жш: division)
- **entity_plural**: kebab‑case, олон тоо (жш: divisions)

Жишээ: Division/Divisions → division/divisions.

2. Бүтэц ба агуулга

- data: API маршрут, контрактууд, React Query use‑case (queries/mutations)
- ui: тогтмолууд (constants), жагсаалт (columns, filters), форм (schema, component, skeleton), диалогүүд (create/edit/delete/restore), action bar, detail header, lookup adapter
- app хуудас: жагсаалт, дэлгэрэнгүй хуудсууд (`app/(dashboard)/infos/__entity_plural__`)

3. Хаана үүсгэх вэ (зорилтот байрлал)

- Модуль: `src/modules/masterdata/__entity_plural__/...`
  - `data/...`
  - `ui/...`
- Хуудас: `src/app/(dashboard)/infos/__entity_plural__/...`

4. Хэрхэн ашиглах вэ (алхам‑алхмаар)

1) Entity‑ийн нэршлээ тодорхойлно.
   - Жш: Employee → Employees → employee → employees
2) `blueprints/feature` доторх хавтсуудыг зорилтот байршилд хуулаад нэршлийг нь хадгална.
   - `data` ба `ui` → `src/modules/masterdata/__entity_plural__/`
   - `app/(dashboard)/infos/__entity_plural__` → `src/app/(dashboard)/infos/__entity_plural__`
3) Шинэчлэлт (find/replace) хийнэ.
   - `__Entity__` → таны PascalCase ганц (жш: Employee)
   - `__Entities__` → таны PascalCase олон (жш: Employees)
   - `__entity_singular__` → таны kebab‑case ганц (жш: employee)
   - `__entity_plural__` → таны kebab‑case олон (жш: employees)
4) API болон домэйны талын name/id/contract‑ыг өөрийн entity‑ийн бодит талбаруудтай нийцүүлнэ.
5) Жагсаалтын багана (`ui/list/columns.tsx.tpl`) болон шүүлтүүрүүдийг (
   `ui/list/filters/*`) өөрийн хэрэгцээнд тааруулж нэмэх/устгах.
6) Дэлгэрэнгүй толгой (`ui/detail/header-info/*`) болон form‑ын талбаруудыг (`ui/form/*`) шаардлагаар өргөтгөнө.

5. Анхдагч тохиргоо ба тэмдэглэл

- Хуудасжуулалт: `page=1`, `page_size = __Entity__Constants.ui.pageSize`
- Жагсаалтын ерөнхий баганууд нь системийн нийтлэг талбаруудыг харуулна (createdBy, createdOn, modifiedBy, modifiedOn, isDeleted, deletedBy, deletedOn)
- Форм нь зөвхөн `code`, `name` талбаруудтай (шууд компайлд хангалттай минимал хувилбар)

6. API ба өгөгдлийн давхарга (data)

- Суурь маршрут: `"/__entity_plural__"` (routes.ts.tpl)
- API үйлдлүүд (index.ts.tpl):
  - get (paged), getById, create, update, delete, restore
  - lookup: search, byIds (label = `code - name`)
- React Query keys (queries/keys.ts.tpl):
  - `all: ["__entity_plural__"]`, `list(request)`, `detail(id)`

7. UI давхарга (ui)

- Constants (`ui/constants.tsx.tpl`):
  - Текстүүд, default pageSize, defaultColumnVisibility
- Жагсаалт (`ui/list/*`):
  - Columns, FilterForm, filter schema/utils, DataListPro ашигласан wrapper компонент
- Форм (`ui/form/*`):
  - Zod schema, React Hook Form, үндсэн талбарууд, skeleton
- Диалог/үйлдлүүд (`ui/dialogs/*`, `ui/actions/*`):
  - create/edit нь sheet хэлбэртэй, delete/restore нь dialog хэлбэртэй
  - Action hook‑ууд амжилтын мэдэгдлийг constants‑оос уншина
- Lookup adapter (`ui/lookup/__Entity__Adapter.tsx.tpl`):
  - key=`__entity_plural__`, label=`code - name`, стандартжуулсан lookup интеграци

8. App хуудсууд (app)

- Жагсаалт: `page.tsx.tpl`
  - `useFilterState` + `useGet__Entity__s` + `__Entity__List`
- Дэлгэрэнгүй: `[id]/page.tsx.tpl`
  - `useGet__Entity__ById` + `__Entity__HeaderInfo` + `__Entity__ActionBar`

9. Хамаарал ба урьдчилсан нөхцөл

- Дотоод импортууд: `@/components/...`, `@/shared/...`, `@/hooks/...`, `@/types/paged-data`, `@/components/lookup`, `@/lib/api`
- Эдгээр нь төслийн бусад хэсэгт аль хэдийн бий байх ёстой (Divisions модулиар шалгаарай).

10. Түргэн find/replace жишээ

- IDE multi‑file replace ашиглана, эсвэл терминал ашиглавал (macOS BSD sed):
  - `LC_ALL=C find src -type f -name "*__*__*" -or -name "*.ts*" -print0 | xargs -0 sed -i '' 's/__Entity__/Employee/g'`
  - Адил зарчмаар бусад placeholder‑ыг солино. (GNU sed хэрэглэвэл `-i` синтакс өөр.)

11. Жишиг (Divisions)‑тай нийцтэй эсэхийг шалгах

- `src/modules/masterdata/divisions` модулийн бүтцийг харьцуулж шалгана.
- Хэрэв нэмэлт lookup эсвэл бизнес дүрэм шаардвал тухайн entity‑ийн `ui/*` болон `data/*` хэсгийг өргөтгөнө.

12. Шалгах жагсаалт

- [ ] Модуль болон app хуудсууд зөв байрласан
- [ ] Placeholder‑ууд бүрэн солигдсон (type/импортуудад үлдээгүй)
- [ ] API маршрутууд backend‑тай таарч байгаа
- [ ] Жагсаалтын шүүлтүүр/багана таны домэйнд тохирсон
- [ ] Формын валидаци болон label‑ууд зөв
- [ ] Навигацад (infos цэс) шинэ entity‑ийн линк нэмсэн

Асуудал гарвал: Divisions модулиар жишээ авч, import замууд болон constants‑ын утгуудыг тулгана.
