import {ReactNode} from "react"
import Sidebar from "@/components/Sidebar"
import Main from "@/components/Main"

export default function DashboardLayout({children}: {children: ReactNode}) {
  return (
    <div className="flex h-dvh">
      <Sidebar />
      <Main>{children}</Main>
    </div>
  )
}