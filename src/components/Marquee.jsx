export default function Marquee({ items }) {
  return (
    <div className="marq" aria-hidden="true">
      <div className="tr">
        {[0, 1].map((group) =>
          items.map((item) => <span key={`${group}-${item}`}>{item}</span>)
        )}
      </div>
    </div>
  )
}
