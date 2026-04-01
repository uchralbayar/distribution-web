import { ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const CHART_COLORS = (theme?: string) => {
  return {
    blue: theme == "dark" ? "hsl(217.2 91.2% 59.8%)" : "hsl(221.2 83.2% 53.3%)",
    orange: "rgb(255, 159, 64)",
    green: "rgb(75, 192, 192)",
    purple: "rgb(153, 102, 255)",
    yellow: "rgb(255, 205, 86)",
    grey: "rgb(201, 203, 207)",
    red: theme == "dark" ? "hsl(0 62.8% 30.6%)" : "hsl(0 84.2% 60.2%)",
  }
}

export function excelFileName(
  disposition: string | undefined,
  defaultName: string = "export.xlsx"
): string {
  if (!disposition) return defaultName

  const utf8Match = disposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/)
  if (utf8Match?.[1]) return decodeURIComponent(utf8Match[1])

  const fallbackMatch = disposition.match(/filename="?([^";]+)"?/)
  if (fallbackMatch?.[1]) return fallbackMatch[1]

  return defaultName
}
