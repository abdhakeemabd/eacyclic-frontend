import React, { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/shadcn/ui/alert-dialog"
import { subscribeToToasts, subscribeToConfirm } from "@/utils/feedbackBus"
import { cn } from "@/lib/utils"

const MotionDiv = motion.div

const VARIANT_META = {
  success: {
    icon: CheckCircle2,
    iconWrap: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
    accent: "border-l-4 border-l-emerald-600",
    bar: "bg-emerald-600",
  },
  error: {
    icon: AlertCircle,
    iconWrap: "bg-rose-50 text-rose-600 border-rose-200/70",
    accent: "border-l-4 border-l-rose-600",
    bar: "bg-rose-600",
  },
  warning: {
    icon: AlertTriangle,
    iconWrap: "bg-amber-50 text-amber-600 border-amber-200/70",
    accent: "border-l-4 border-l-amber-500",
    bar: "bg-amber-500",
  },
  info: {
    icon: Info,
    iconWrap: "bg-slate-100 text-[#134e35] border-slate-200",
    accent: "border-l-4 border-l-[#134e35]",
    bar: "bg-[#134e35]",
  },
}

function ToastItem({ toast, onDismiss }) {
  const meta = VARIANT_META[toast.variant] || VARIANT_META.info
  const Icon = meta.icon
  const totalDuration = toast.duration && toast.duration > 0 ? toast.duration : 0
  const [remainingMs, setRemainingMs] = useState(totalDuration)
  const [isPaused, setIsPaused] = useState(false)
  const lastTickRef = useRef(null)

  useEffect(() => {
    setRemainingMs(totalDuration)
  }, [totalDuration, toast.id])

  useEffect(() => {
    if (totalDuration <= 0 || isPaused) return undefined

    lastTickRef.current = Date.now()
    const interval = setInterval(() => {
      const now = Date.now()
      const elapsed = now - (lastTickRef.current || now)
      lastTickRef.current = now

      setRemainingMs((prev) => Math.max(0, prev - elapsed))
    }, 50)

    return () => clearInterval(interval)
  }, [isPaused, totalDuration])

  useEffect(() => {
    if (totalDuration > 0 && remainingMs <= 0) {
      onDismiss(toast.id)
    }
  }, [onDismiss, remainingMs, toast.id, totalDuration])

  const secondsLeft = totalDuration > 0 ? Math.max(1, Math.ceil(remainingMs / 1000)) : 0
  const progressPct = totalDuration > 0 ? Math.max(0, Math.min(100, (remainingMs / totalDuration) * 100)) : 0

  return (
    <MotionDiv
      layout
      initial={{ opacity: 0, y: -14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.96 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-auto relative overflow-hidden w-full max-w-sm rounded-2xl border border-gray-200/90 bg-white/95 backdrop-blur-md p-3.5 shadow-lg shadow-black/8 flex items-start gap-3",
        meta.accent
      )}
    >
      <div className={cn("w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 mt-0.5", meta.iconWrap)}>
        <Icon className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0 pt-0.5">
        {toast.title && (
          <p className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
            {toast.title}
          </p>
        )}
        {toast.description && (
          <p className="text-xs text-gray-600 leading-relaxed mt-0.5 break-words">
            {toast.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {totalDuration > 0 && (
          <span
            className="text-[11px] font-semibold tabular-nums text-gray-400 px-1"
            title={isPaused ? "Timer paused" : `Closes in ${secondsLeft}s`}
          >
            {secondsLeft}s
          </span>
        )}
        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          aria-label="Dismiss notification"
          className="p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {totalDuration > 0 && (
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gray-100/90">
          <div
            className={cn("h-full transition-[width] duration-75 ease-linear", meta.bar)}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </MotionDiv>
  )
}

export default function FeedbackHost() {
  const [toasts, setToasts] = useState([])
  const [confirmState, setConfirmState] = useState(null)

  useEffect(() => {
    const unsubscribeToasts = subscribeToToasts((newToast) => {
      setToasts((prev) => [newToast, ...prev].slice(0, 4))
    })
    const unsubscribeConfirm = subscribeToConfirm((req) => {
      setConfirmState((prev) => {
        if (prev?.resolve) {
          prev.resolve({ isConfirmed: false })
        }
        return req
      })
    })

    return () => {
      unsubscribeToasts()
      unsubscribeConfirm()
    }
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const closeConfirm = (confirmed) => {
    if (!confirmState) return
    const { resolve } = confirmState
    setConfirmState(null)
    resolve({ isConfirmed: confirmed })
  }

  return (
    <>
      {/* Shadcn Toast Stack */}
      <div className="pointer-events-none fixed top-4 right-4 left-4 sm:left-auto z-[100] flex flex-col items-end gap-2.5 sm:w-96 print:hidden">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onDismiss={dismissToast} />
          ))}
        </AnimatePresence>
      </div>

      {/* Shadcn Confirmation AlertDialog */}
      <AlertDialog
        open={Boolean(confirmState)}
        onOpenChange={(open) => {
          if (!open && confirmState) {
            closeConfirm(false)
          }
        }}
      >
        <AlertDialogContent>
          <div className="flex items-start gap-3.5">
            <div
              className={cn(
                "w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5",
                confirmState?.destructive
                  ? "bg-rose-50 text-rose-600 border-rose-200/70"
                  : "bg-[#f0f4f1] text-[#134e35] border-emerald-200/70"
              )}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>

            <AlertDialogHeader className="flex-1">
              <AlertDialogTitle>{confirmState?.title}</AlertDialogTitle>
              {confirmState?.description && (
                <AlertDialogDescription>{confirmState.description}</AlertDialogDescription>
              )}
            </AlertDialogHeader>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => closeConfirm(false)}>
              {confirmState?.cancelText || "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => closeConfirm(true)}
              className={cn(
                confirmState?.destructive
                  ? "bg-rose-600 hover:bg-rose-700 text-white"
                  : "bg-[#134e35] hover:bg-[#0e3a27] text-white"
              )}
            >
              {confirmState?.confirmText || "Confirm"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
