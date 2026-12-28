import Header from "@/components/Header";
import {ChevronRight} from "lucide-react"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="min-h-dvh flex items-center justify-center">
          <div className="max-w-5xl mx-auto flex flex-col gap-6 md:gap-8 items-center justify-center text-center px-4">
            <ol className="flex items-center gap-2">
              <li className="text-xs md:text-sm py-1 px-3 border border-border rounded-full bg-surface-hover">AI Job Analysis</li>
              <li className="text-xs md:text-sm py-1 px-3 border border-border rounded-full bg-surface-hover">AI Preperation Plan</li>
              <li className="text-xs md:text-sm py-1 px-3 border border-border rounded-full bg-surface-hover">Resume Match Analysis</li>
            </ol>
            <h1 className="text-5xl lg:text-6xl font-semibold leading-14 lg:leading-16">Stop losing track of opportunities. Start preparing to get hired</h1>
            <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">Manage every application, understand job requirements, and prepare for interviews with AI-powered guidance.</p>
            <button className="bg-primary text-primary-foreground hover:bg-primary-hover text-lg pl-6 pr-12 py-3 rounded-md font-medium cursor-pointer relative group transition-all duration-300">
              <span>Start for free</span>
              <ChevronRight className="absolute top-1/2 right-4 -translate-y-1/2 group-hover:right-2 transition-all" />
            </button>
          </div>
        </section>
      </main>
    </>
  )
}
