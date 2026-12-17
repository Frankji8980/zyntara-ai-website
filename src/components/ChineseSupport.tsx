import { useEffect, useRef, useState } from 'react'

// Chinese-language customer support agent, hosted separately (blueberry-agent-demo on Render).
// vercel.json forwards /cs, /promos, /posters, /report and /ib-report to it, so the chat runs on this site's own
// origin and its sign-in cookie stays first-party. Nothing is loaded until the first click.
const SUPPORT_URL: string = import.meta.env.VITE_CS_URL ?? '/cs?embed=1'

export function ChineseSupport() {
  const [open, setOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const [ready, setReady] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const supportOrigin = new URL(SUPPORT_URL, window.location.href).origin
    const close = () => {
      setOpen(false)
      launcherRef.current?.focus()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    // The chat's own close button posts {type: 'bb-close'}; accept it only from the chat's origin
    const onMessage = (e: MessageEvent) => {
      if (e.origin === supportOrigin && e.data?.type === 'bb-close') close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('message', onMessage)
    const focus = window.setTimeout(() => frameRef.current?.focus(), 300)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('message', onMessage)
      window.clearTimeout(focus)
    }
  }, [open])

  return (
    <>
      {started ? (
        <div
          role="dialog"
          aria-label="中文客服"
          aria-hidden={!open}
          className={`fixed inset-0 z-[200] overflow-hidden bg-white transition duration-300 ease-out sm:inset-auto sm:right-6 sm:bottom-[5rem] sm:h-[min(704px,calc(100vh-7rem))] sm:w-[400px] sm:origin-bottom-right sm:rounded-3xl sm:shadow-[0_5px_40px_rgba(9,14,21,0.18)] sm:ring-1 sm:ring-black/5 ${
            open
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none invisible translate-y-4 scale-95 opacity-0'
          }`}
        >
          {!ready ? (
            <p className="absolute inset-0 grid place-items-center text-[14px] text-black/45">
              正在打开中文客服…
            </p>
          ) : null}
          <iframe
            ref={frameRef}
            src={SUPPORT_URL}
            title="中文客服"
            onLoad={() => setReady(true)}
            className="relative h-full w-full border-0"
          />
        </div>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        lang="zh-CN"
        onClick={() => {
          setStarted(true)
          setOpen((value) => !value)
        }}
        aria-expanded={open}
        className="fixed right-4 bottom-4 z-[60] flex items-center gap-3 rounded-full border border-black bg-white px-4 py-2 text-[13px] text-black shadow-lg transition hover:bg-black hover:text-white sm:right-6 sm:bottom-6 sm:px-5 sm:text-[14px]"
      >
        <span className="h-2 w-2 rounded-full bg-[#1554ff]" />
        {open ? '收起客服' : '中文客服'}
      </button>
    </>
  )
}
