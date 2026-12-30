import { ReactNode } from "react"
import { createPortal } from "react-dom"

interface ModalType {
  children: ReactNode,
  onClose: () => void
}

const Modal = ({children, onClose}: ModalType) => {
  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div onClick={e => e.stopPropagation()} className="w-full max-w-lg rounded-xl bg-surface p-6">
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal