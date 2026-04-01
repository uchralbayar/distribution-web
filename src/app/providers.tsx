"use client"

import InnerProviders from "./inner-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { queryClient } from "@/lib/react-query"
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js"
import { SessionProvider } from "next-auth/react"
import { useTheme } from "next-themes"
import React from "react"

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

interface IProps {
  children: React.ReactNode
}

export default function Providers({ children }: IProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <InnerProviders>{children}</InnerProviders>
        </ThemeProvider>
      </SessionProvider>
    </QueryClientProvider>
  )
}
