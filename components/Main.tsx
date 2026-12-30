import {ReactNode} from "react"

const Main = ({children}: {children: ReactNode}) => {
  return (
    <main className="grow py-4 px-5">
      {children}
    </main>
  )
}

export default Main