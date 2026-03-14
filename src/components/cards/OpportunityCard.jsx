import { Bookmark } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Card from '../ui/Card'
import MatchScoreRing from '../ui/MatchScoreRing'

export default function OpportunityCard({ opportunity, onApply }) {
  return (
    <Card className="h-full">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{opportunity.title}</h3>
          <p className="text-sm text-brand-muted">{opportunity.organization}</p>
        </div>
        <Bookmark size={18} className="text-slate-400" />
      </div>
      <div className="mb-3 flex items-center justify-between"><Badge type={opportunity.type} /><span className="text-xs text-slate-500">{opportunity.location}</span></div>
      <div className="mb-2"><MatchScoreRing score={opportunity.matchScore} /></div>
      <p className="line-clamp-2 text-sm text-slate-600">{opportunity.description}</p>
      <p className="mt-2 text-xs text-slate-500">Deadline: {opportunity.deadline || 'Rolling'}</p>
      <Button className="mt-3 w-full" onClick={() => onApply(opportunity)}>Apply Now</Button>
    </Card>
  )
}
