import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '../lib/device'

type Props = { video: string; poster: string; domain: string }

/**
 * Janela de navegador com a gravação do site do cliente rodando dentro (rolagem, 3D e animações reais).
 * O vídeo só baixa e toca enquanto a janela está na tela; com "reduzir movimento" fica só o pôster.
 * Tilt 3D sutil com o mouse.
 */
export default function BrowserMockup({ video, poster, domain }: Props) {
  const card = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)

  // toca só quando visível (economiza dados e GPU com 6 vídeos na página)
  useEffect(() => {
    const v = vid.current
    if (!v || prefersReducedMotion()) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== 'auto') v.preload = 'auto'
          v.play().catch(() => {})
        } else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  // tilt: só com mouse de verdade
  useEffect(() => {
    const el = card.current
    if (!el || !window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3.out' })
    gsap.set(el, { transformPerspective: 1400 })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * 7)
      rx(-((e.clientY - r.top) / r.height - 0.5) * 5)
    }
    const leave = () => {
      rx(0)
      ry(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div ref={card} className="mockup will-change-transform">
      <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[#16161b] px-4 py-3">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[rgb(242_240_235/0.16)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[rgb(242_240_235/0.16)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[rgb(242_240_235/0.16)]" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-[70%] items-center gap-2 rounded-full bg-[rgb(242_240_235/0.06)] px-4 py-1 text-[12px] text-[var(--ink-faint)]">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <rect x="1" y="5" width="8" height="6" rx="1.5" />
            <path d="M3 5V3.5a2 2 0 0 1 4 0V5" />
          </svg>
          <span className="min-w-0 truncate">{domain}</span>
        </span>
        <span className="hidden w-[42px] shrink-0 sm:block" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-graphite)]">
        <video
          ref={vid}
          src={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
