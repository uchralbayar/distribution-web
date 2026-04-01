import { OrderMonthChartResponse } from "../../Types/OrderMonthChartResponse"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CHART_COLORS } from "@/lib/utils"
import { useTheme } from "next-themes"
import { Bar } from "react-chartjs-2"

const OrderMonthChartComponent = ({ data }: { data: OrderMonthChartResponse }) => {
  const { theme } = useTheme()

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  }

  const getPreparedData = () => {
    return {
      labels: data.datas.map((e) => e.month),
      datasets: [
        {
          label: "Захиалга",
          data: data.datas.map((e) => e.count),
          backgroundColor: CHART_COLORS(theme).blue,
        },
        {
          label: "Буцаалт",
          data: data.datas.map((e) => 0),
          backgroundColor: CHART_COLORS(theme).red,
        },
      ],
    }
  }

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Захиалга</CardTitle>
      </CardHeader>
      <CardContent className="flex h-[50vh] items-center justify-center">
        <Bar options={options} data={getPreparedData()} />
      </CardContent>
    </Card>
  )
}

export default OrderMonthChartComponent
