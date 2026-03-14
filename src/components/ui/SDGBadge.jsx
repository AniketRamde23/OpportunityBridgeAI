const sdg = {
  4: { color: '#C5192D', text: 'SDG 4 Quality Education' },
  8: { color: '#A21942', text: 'SDG 8 Decent Work' },
  10: { color: '#DD1367', text: 'SDG 10 Reduced Inequalities' }
}

export default function SDGBadge({ number }) {
  const item = sdg[number]
  if (!item) return null
  return <span className="rounded-full px-2 py-1 text-xs font-semibold text-white" style={{ backgroundColor: item.color }}>{item.text}</span>
}
