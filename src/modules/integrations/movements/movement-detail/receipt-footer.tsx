export default function ReceiptFooter() {
  return (
    <div className="mx-auto mt-10 w-[72%] text-[11pt] leading-[1.25]">
      <div className="grid grid-cols-[1fr_1.15fr] items-baseline gap-4">
        <div className="text-right">Хүлээж авсан ажилтан:</div>
        <div>\.................................\</div>
      </div>
      <div className="grid grid-cols-[1fr_1.15fr] items-baseline gap-4">
        <div className="text-right">Хүлээлгэж өгсөн ажилтан:</div>
        <div>\.................................\</div>
      </div>
      <div className="grid grid-cols-[1fr_1.15fr] items-baseline gap-4">
        <div className="text-right">Гарахын шалган:</div>
        <div>\.................................\</div>
      </div>
      <div className="grid grid-cols-[1fr_1.15fr] items-baseline gap-4">
        <div className="text-right">Орохын шалган:</div>
        <div>\.................................\</div>
      </div>
    </div>
  )
}
