import ReceiptFooter from "../receipt-footer"
import { MovementDetailResponse } from "@/modules/integrations/movements/movement-detail/movement-detail-schema"

type Props = {
  data: MovementDetailResponse
  withBarCode: boolean
}

export default function PrintIncomeReceiptContent({ data, withBarCode = false }: Readonly<Props>) {
  const sumOuComeQuantity = data.incomeItems.reduce((sum, item) => sum + item.outcomeQuantity, 0)
  const incomeQuantity = data.incomeItems.reduce((sum, item) => sum + item.incomeQuantity, 0)
  const differenceQuantity = data.incomeItems.reduce((sum, item) => sum + item.differenceQuantity, 0)
  console.log(data, "INCOME")
  return (
    <div id="print-area" className="w-full bg-white p-4 text-black">
      <div
        className="mx-auto w-full border border-black p-6"
        style={{ fontFamily: "Arial, Helvetica, sans-serif", fontSize: "11pt", lineHeight: 1.25 }}
      >
        <div className="mb-2 border-b border-black pb-1 text-right text-[11pt] leading-tight">
          БҮС хоорондын хөдөлгөөний баримт
        </div>

        <div className="mb-4 text-center text-[13pt] font-semibold leading-tight">
          БҮС хоорондын хөдөлгөөний хүлээн авсан баримт
        </div>

        <div className="mb-4 grid grid-cols-4 gap-8 text-[11pt] leading-[1.25]">
          <div className="text-right">
            <div>SAP дугаар:</div>
            <div>Илгээсэн салбар: </div>
            <div>Захиалгын дугаар: </div>
          </div>
          <div>
            <div>{data?.outcomeSendToSap?.value ?? "..."}</div>
            <div>{data?.outcomeStorageName}</div>
            <div>{data?.purchaseOrderNumber}</div>
          </div>
          <div className="text-right">
            <div>Хүлээн авсан салбар: </div>
            <div>Хүлээн авсан огноо:</div>
            <div>Тээврийн хэрэгсэл :</div>
            <div>Эзэлхүүн :</div>
          </div>
          <div>
            <div>{data?.incomeStorageName}</div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>

        <table className="mb-1 w-full text-[11pt] leading-tight">
          <thead>
            <tr className="bg-[#cdd9e6] text-center">
              <th rowSpan={2} className="px-2 py-1.5">
                №
              </th>
              <th rowSpan={2} className="px-2 py-1.5">
                Барааны нэр
              </th>
              <th rowSpan={2} className="px-2 py-1.5">
                Барааны код
              </th>
              {withBarCode && (
                <th rowSpan={2} className="px-2 py-1.5">
                  Баркод
                </th>
              )}
              <th rowSpan={2} className="px-2 py-1.5">
                Хэмжих нэгж
              </th>
              <th rowSpan={2} className="px-2 py-1.5">
                Хайрцаган дахь тоо
              </th>
              <th colSpan={3} className="px-2 py-1.5">
                Тоо ширхэг
              </th>
            </tr>
            <tr className="border-t border-black bg-[#cdd9e6] text-center">
              <th className="px-2 py-0.5">Илгээсэн</th>
              <th className="px-2 py-0.5">Хүлээн авсан</th>
              <th className="px-2 py-0.5">Зөрүү</th>
            </tr>
          </thead>
          <tbody>
            {data?.incomeItems.map((item, index) => (
              <tr key={item.id} className="border-b border-black text-center">
                <td className="py-2">{index + 1}</td>
                <td className="py-2">{item.productName}</td>
                <td className="py-2">{item.productSku}</td>
                {withBarCode && <td className="py-2">{item.barcodeId}</td>}
                <td className="py-2">{item.measureName}</td>
                <td className="py-2">{item.quantityInBox}</td>
                <td className="py-2">{item.outcomeQuantity}</td>
                <td className="py-2">{item.incomeQuantity}</td>
                <td className="py-2">{item.differenceQuantity}</td>
              </tr>
            ))}
            <tr className="">
              <td></td>
              <td></td>
              <td></td>
              {withBarCode && <td></td>}
              <td></td>
              <td></td>
              <td className="px-2 pt-4 text-center font-bold">{sumOuComeQuantity}</td>
              <td className="px-2 pt-4 text-center font-bold">{incomeQuantity}</td>
              <td className="px-2 pt-4 text-center font-bold">{differenceQuantity}</td>
            </tr>
          </tbody>
        </table>
        {/* <div className="mb-2 pr-24 text-right text-[11pt] leading-tight">60</div> */}
        <ReceiptFooter />
      </div>
    </div>
  )
}
