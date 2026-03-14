import { Globe, Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import SDGBadge from '../ui/SDGBadge'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 font-bold text-brand-primary"><Globe size={20} /> OpportunityBridge AI</div>
        <div className="hidden gap-6 md:flex text-sm font-medium">
          <Link to="/">Home</Link><Link to="/student">Student</Link><Link to="/recruiter">Recruiter</Link><Link to="/insights">Insights</Link>
        </div>
        <div className="hidden items-center gap-2 lg:flex"><SDGBadge number={10} /><SDGBadge number={4} /><SDGBadge number={8} /></div>
        <button className="md:hidden"><Menu /></button>
      </div>
    </nav>
  )
}
