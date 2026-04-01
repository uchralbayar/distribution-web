import ReceiptFooter from "../receipt-footer"
import { MovementDetailResponse } from "@/modules/integrations/movements/movement-detail/movement-detail-schema"

type Props = {
  data: MovementDetailResponse
  withBarCode: boolean
}

export default function PrintOutcomeReceiptContent({ data, withBarCode = false }: Readonly<Props>) {
  const sumOuComeQuantity = data.outcomeItems.reduce((sum, item) => sum + item.outcomeQuantity, 0)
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
          БҮС хоорондын хөдөлгөөний шилжүүлсэн баримт
        </div>

        <div className="mb-4 grid grid-cols-4 gap-8 text-[11pt] leading-[1.25]">
          <div className="text-right">
            <div>SAP дугаар:</div>
            <div>Илгээсэн салбар: </div>
            <div>Илгээсэн огноо: </div>
            <div>Захиалгын дугаар: </div>
          </div>
          <div>
            <div>{data?.outcomeSendToSap?.value ?? "..."}</div>
            <div>{data?.outcomeStorageName}</div>
            <div>{data?.date}</div>
            <div>{data?.purchaseOrderNumber}</div>
          </div>
          <div className="text-right">
            <div>Хүлээн авах салбар: </div>
            <div>Тээврийн хэрэгсэл :</div>
            <div>Эзэлхүүн :</div>
          </div>
          <div>
            <div>{data?.incomeStorageName}</div>
            <div></div>
            <div></div>
          </div>
        </div>

        <table className="mb-1 w-full text-[11pt] leading-tight">
          <thead>
            <tr className="bg-[#cdd9e6] text-center text-[#0f172a]">
              <th className="px-2 py-1.5">№</th>
              <th className="px-2 py-1.5">Барааны нэр</th>
              <th className="px-2 py-1.5">Барааны код</th>
              {withBarCode && <th className="px-2 py-1.5">Баркод</th>}
              <th className="px-2 py-1.5">Хэмжих нэгж</th>
              <th className="px-2 py-1.5">Хайрцаган дахь тоо</th>
              <th className="px-2 py-1.5">Тоо ширхэг</th>
            </tr>
          </thead>
          <tbody>
            {data?.outcomeItems.map((item, index) => (
              <tr key={item.id} className="border-b border-black text-center">
                <td className="py-2">{index + 1}</td>
                <td className="py-2">{item.productName}</td>
                <td className="py-2">{item.productSku}</td>
                {withBarCode && <td className="py-2">{item.barcodeId}</td>}
                <td className="py-2">{item.measureName}</td>
                <td className="py-2">{item.quantityInBox}</td>
                <td className="py-2">{item.outcomeQuantity}</td>
              </tr>
            ))}
            <tr className="">
              <td></td>
              <td></td>
              <td></td>
              {withBarCode && <td></td>}
              <td className="px-2 pt-4 text-center font-bold">{}</td>
              <td className="px-2 pt-4 text-center font-bold">{sumOuComeQuantity}</td>
              <td className="px-2 pt-4 text-center font-bold">{sumOuComeQuantity}</td>
            </tr>
          </tbody>
        </table>

        {/* <div className="mb-2 pr-24 text-right text-[11pt] leading-tight">60</div> */}

        <ReceiptFooter />
      </div>
    </div>
  )
}
