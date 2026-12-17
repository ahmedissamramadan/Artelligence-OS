export default function Card({ title, subtitle, right, children, className = '', bodyClass = '' }) {
  return (
    <section className={'relative glass ' + className}>
      <span className="pointer-events-none absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-white/35" />
      <span className="pointer-events-none absolute -right-px -top-px h-2.5 w-2.5 border-r border-t border-white/35" />
      <span className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-white/35" />
      <span className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-white/35" />
      <div className="flex items-center justify-between gap-3 border-b border-white/5 px-4 py-3">
        <div>
          <h2 className="label">{title}</h2>
          {subtitle ? <p className="mt-1 text-[11px] text-white/30">{subtitle}</p> : null}
        </div>
        {right}
      </div>
      <div className={bodyClass}>{children}</div>
    </section>
  )
}
