import { useEffect } from 'react'
import { usePhoneStore } from '../stores/phoneStore'

export default function Toast() {
  const toast = usePhoneStore((s) => s.toast)
  const showToast = usePhoneStore((s) => s.showToast)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => showToast(null), 2200)
    return () => clearTimeout(id)
  }, [toast, showToast])

  if (!toast) return null
  return (
    <div className="pointer-events-none absolute inset-x-8 bottom-24 z-50 animate-popIn rounded-xl bg-black/85 px-4 py-2.5 text-center text-[13px] text-white backdrop-blur">
      {toast}
    </div>
  )
}
