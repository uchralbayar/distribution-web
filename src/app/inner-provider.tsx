import { ConfigProvider, theme as antdTheme } from "antd"
import { useTheme } from "next-themes"

interface IProps {
  children: React.ReactNode
}

export default function InnerProviders({ children }: IProps) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      }}
    >
      {children}
    </ConfigProvider>
  )
}
