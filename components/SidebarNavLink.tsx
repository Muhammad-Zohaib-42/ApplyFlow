"use client"

import Link from "next/link"
import {ReactNode} from "react"
import {usePathname} from "next/navigation"

interface SidebarNavLinkType {
  icon: ReactNode,
  title: string,
  href: string
}

const SidebarNavLink = ({icon, title, href}: SidebarNavLinkType) => {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <li>
      <Link className={`flex items-center gap-2 rounded-lg px-3 py-2 transition-colors cursor-pointer ${isActive ? "bg-surface-selected text-surface-selected-foreground" : "bg-transparent hover:bg-nav-hover"}`} href={href}>
        {icon}
        <span className="text-[18px] tracking-wide font-semibold">{title}</span>
      </Link>
    </li>
  )
}

export default SidebarNavLink