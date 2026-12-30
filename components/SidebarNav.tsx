import {LayoutDashboard, BriefcaseBusiness, CalendarDays, BookOpenCheck, ListTodo, NotebookPen, UserRound} from "lucide-react"
import { ReactNode } from "react"
import SidebarNavLink from "@/components/SidebarNavLink"

interface Link {
  icon: ReactNode,
  title: string,
  href: string
}

const links: Link[] = [
  {
    icon: <LayoutDashboard size={18} />,
    title: "Overview",
    href: "/dashboard"
  },
  {
    icon: <BriefcaseBusiness size={18} />,
    title: "Applications",
    href: "/dashboard/applications"
  },
  {
    icon: <CalendarDays size={18} />,
    title: "Interviews",
    href: "/dashboard/interviews"
  },
  {
    icon: <BookOpenCheck size={18} />,
    title: "Preperation",
    href: "/dashboard/preperations"
  },
  {
    icon: <ListTodo size={18} />,
    title: "Tasks",
    href: "/dashboard/tasks"
  },
  {
    icon: <NotebookPen size={18} />,
    title: "Notes",
    href: "/dashboard/notes"
  },
  {
    icon: <UserRound size={18} />,
    title: "Profile",
    href: "/dashboard/profile"
  },
]

const SidebarNav = () => {

  return (
    <nav>
      <ul className="flex flex-col gap-2">
        {
          links.map((link, idx) => <SidebarNavLink key={idx} {...link} />)
        }
      </ul>
    </nav>
  )
}

export default SidebarNav