import SDGBadge from '../ui/SDGBadge'

export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-6 text-center text-sm text-brand-muted">
        <p>Bridging talent to global opportunities with AI.</p>
        <div className="flex gap-2"><SDGBadge number={10} /><SDGBadge number={4} /><SDGBadge number={8} /></div>
      </div>
    </footer>
  )
}
