import ProgressBar from '../ui/ProgressBar'

export default function CandidateCard({ candidate }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-semibold">{candidate.candidateName}</h4>
        <span className="text-sm font-bold">{candidate.overallScore}%</span>
      </div>
      <ProgressBar value={candidate.overallScore} />
    </div>
  )
}
