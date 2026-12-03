"use client";

import { Tooltip } from "recharts"
import { ThemeProvider } from "./theme-provider"
import { TooltipProvider } from "../ui/tooltip"
import { Toaster } from "../ui/toast"
import { Query } from "@tanstack/react-query";
import { QueryProvider } from "./query-provider";
 
export  function RootProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <TooltipProvider>
                <QueryProvider>
                    {children}
                    <Toaster/>
                </QueryProvider>
            </TooltipProvider>    
          </ThemeProvider>
    
    </>
  )
}