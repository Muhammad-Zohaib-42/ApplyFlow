import Image from "next/image"
import Link from "next/link"
import SidebarNav from "@/components/SidebarNav"
import { ChevronDown } from "lucide-react"

const Sidebar = () => {
  return (
    <aside className="w-62.5 border-r border-border p-4 flex flex-col justify-between">
      <div className="flex flex-col gap-5">
        <div>
          <Link href="/" className="flex items-center">
            <Image src="/logo.svg" alt="apply flow logo" height="50" width="50" />
            <span className="text-2xl font-bold text-primary">ApplyFlow</span>
          </Link>
        </div>
        <SidebarNav />
      </div>
      <div className="w-full">
        <button className="w-full p-2 rounded-lg transition-colors duration-300 hover:bg-nav-hover flex items-center gap-1 cursor-pointer relative group">
          <div className="hidden group-hover:flex group-hover:bg-[#F0EFED] p-1 absolute top-1/2 -translate-y-1/2 right-2 rounded transition-colors duration-300">
            <ChevronDown size={22} />
          </div>
          <div className="shrink-0 h-8 w-8 rounded-full bg-slate-900">
            {/* <Image /> */}
          </div>
          <div className="grow text-start flex flex-col w-full truncate">
            <span className="text-sm truncate font-semibold">Muhammad Zohaib Ranjha</span>
            <span className="text-xs truncate">muhammadzohaibranjha42@gmail.com</span>
          </div>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar