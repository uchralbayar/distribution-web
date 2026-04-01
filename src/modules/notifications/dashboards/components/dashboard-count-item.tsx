import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import React from "react"
import { animated, useSpring } from "react-spring"

const AnimatedNumber = ({ n }: { n: number }) => {
  const { number } = useSpring({
    from: { number: 0 },
    number: n,
    delay: 200,
    config: { mass: 1, tension: 20, friction: 10 },
  })

  return (
    <animated.div>{number.to((n) => n.toLocaleString("mn-MN", { maximumFractionDigits: 0 }))}</animated.div>
  )
}

interface IProps {
  value: number
  label: string
  href: string
  icon: React.ReactElement
}

const DashboardCountItem = ({ value, label, href, icon }: IProps) => {
  return (
    <Link href={href}>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{label}</CardTitle>
          {icon}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            <AnimatedNumber n={value} />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

export default DashboardCountItem
