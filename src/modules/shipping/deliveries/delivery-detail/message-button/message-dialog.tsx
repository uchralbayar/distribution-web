import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface IProps {
  open: boolean
  isPending: boolean
  phones: string[]
  setOpen: (value: boolean) => void
  onSubmit: (phone: string) => void
}

const MessageDialog: React.FC<IProps> = ({ open, isPending, phones, setOpen, onSubmit }) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Мессеж илгээх</DialogTitle>
          <DialogDescription>
            Энд тухайн харилцагчийн бүх дугаар луу эсвэл тухайн нэг дугаарыг сонгож мессеж илгээнэ үү.
          </DialogDescription>
        </DialogHeader>
        <div className="my-8">
          <RadioGroup defaultValue="comfortable">
            <div className="flex items-center space-x-2">
              <RadioGroupItem disabled={isPending} onClick={() => onSubmit("")} value="" id="r1" />
              <Label htmlFor="r1">Бүх дугаар</Label>
            </div>
            {phones?.map((phone, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem
                  disabled={isPending}
                  onClick={() => onSubmit(phone)}
                  value={phone}
                  id={`r${index + 2}`}
                />
                <Label htmlFor={`r${index + 2}`}>{phone}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MessageDialog
