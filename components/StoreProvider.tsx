"use client"

import {ReactNode} from "react"
import {Provider} from "react-redux"
import {store} from "../store/store"

interface StoreProviderType {
  children: ReactNode
}

const StoreProvider = ({children}: StoreProviderType) => {
  return (
    <Provider store={store}>
        {children}
    </Provider>
  )
}

export default StoreProvider