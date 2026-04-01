import { OrderTypeChartResponse } from "../../Types/OrderTypeChartResponse"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CHART_COLORS } from "@/lib/utils"
import { useTheme } from "next-themes"
import { Pie } from "react-chartjs-2"

const OrderTypeChartComponent = ({ data }: { data: OrderTypeChartResponse }) => {
  const { theme } = useTheme()

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right" as const,
      },
      title: {
        display: true,
        text: `Нийт: ${data.total}`,
      },
    },
  }

  const getPreparedData = () => {
    return {
      labels: data.datas.map((e) => e.type),
      datasets: [
        {
          label: "Нийт",
          data: data.datas.map((e) => e.count),
          backgroundColor: Object.values(CHART_COLORS(theme)),
        },
      ],
    }
  }

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Захиалгын төрлөөр</CardTitle>
      </CardHeader>
      <CardContent className="flex h-[50vh] items-center justify-center">
        <Pie options={options} data={getPreparedData()} />
      </CardContent>
    </Card>
  )
}

export default OrderTypeChartComponent
