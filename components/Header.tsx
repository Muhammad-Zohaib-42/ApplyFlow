import Image from "next/image"
import Link from "next/link"

const Header = () => {
  return (
    <header className="bg-background fixed top-0 left-0 w-full p-4 h-16 flex items-center justify-between">
      <Link href="/" className="flex items-center">
        <Image src="/logo.svg" alt="apply flow logo" height="50" width="50" />
        <span className="text-2xl font-bold text-primary">ApplyFlow</span>
      </Link>
      <div className="space-x-2">
        <Link className="px-3.5 py-2.25 rounded-lg transition-all duration-300 hover:bg-nav-hover tracking-wide grow-0" href="/login">Login</Link>
        <Link className="px-3.5 py-2.25 rounded-lg bg-primary hover:bg-primary-hover transition-all duration-300 text-primary-foreground grow-0" href="/dashboard">Start for free</Link>
      </div>
    </header>
  )
}

export default Header