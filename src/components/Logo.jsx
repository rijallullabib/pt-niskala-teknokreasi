import { useId } from 'react'

export default function Logo({ size = 56 }) {
  const id = 'lg' + useId().replace(/[:]/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2cf72" />
          <stop offset="1" stopColor="#b07d1c" />
        </linearGradient>
      </defs>
      <path
        d="M24 98V28h17l34 43V28h18v70H77L42 55v43z"
        fill="#2b4676"
        stroke="rgba(242,207,114,.55)"
      />
      <path d="M62 5c12 12 16 26 0 47-16-21-12-35 0-47z" fill={`url(#${id})`} />
      <path
        d="M33 62c4-8 14-9 18-3-5-1-9 1-9 5 4-1 8 2 6 6-6-1-14-2-15-8z"
        fill={`url(#${id})`}
        opacity=".9"
      />
      <ellipse
        cx="60"
        cy="64"
        rx="56"
        ry="19"
        transform="rotate(-22 60 64)"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="4.5"
      />
      <g fill={`url(#${id})`}>
        <rect x="98" y="14" width="6" height="6" />
        <rect x="106" y="22" width="5" height="5" />
        <rect x="98" y="26" width="4" height="4" />
      </g>
    </svg>
  )
}
