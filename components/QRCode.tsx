'use client'

const QRCode = ({ url = 'https://orso-story.fr/app', size = 200 }) => {
  // QR Code SVG simplifié (pattern représentatif)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className="rounded-lg"
    >
      {/* Background */}
      <rect width="200" height="200" fill="white" />
      
      {/* QR Pattern (simplified representation) */}
      <g fill="black">
        {/* Corner squares */}
        <rect x="10" y="10" width="60" height="60" rx="5" />
        <rect x="20" y="20" width="40" height="40" fill="white" />
        <rect x="30" y="30" width="20" height="20" />
        
        <rect x="130" y="10" width="60" height="60" rx="5" />
        <rect x="140" y="20" width="40" height="40" fill="white" />
        <rect x="150" y="30" width="20" height="20" />
        
        <rect x="10" y="130" width="60" height="60" rx="5" />
        <rect x="20" y="140" width="40" height="40" fill="white" />
        <rect x="30" y="150" width="20" height="20" />
        
        {/* Center pattern */}
        <rect x="85" y="85" width="30" height="30" rx="5" />
        <rect x="90" y="90" width="20" height="20" fill="white" />
        <rect x="95" y="95" width="10" height="10" />
        
        {/* Data modules (simplified) */}
        {[...Array(8)].map((_, i) => (
          <g key={i}>
            <rect x={80 + (i % 3) * 15} y={40 + Math.floor(i / 3) * 15} width="8" height="8" />
            <rect x={40 + (i % 3) * 15} y={80 + Math.floor(i / 3) * 15} width="8" height="8" />
            <rect x={120 + (i % 3) * 15} y={90 + Math.floor(i / 3) * 15} width="8" height="8" />
            <rect x={90 + (i % 3) * 15} y={130 + Math.floor(i / 3) * 15} width="8" height="8" />
          </g>
        ))}
        
        {/* Random pattern for realistic look */}
        {[75, 105, 75, 105, 120, 45, 155, 75, 45, 155].map((x, i) => (
          <rect
            key={`r${i}`}
            x={x}
            y={[75, 75, 105, 105, 50, 100, 100, 50, 120, 120][i]}
            width="8"
            height="8"
          />
        ))}
      </g>
      
      {/* Center logo */}
      <rect x="85" y="85" width="30" height="30" fill="white" rx="5" />
      <text
        x="100"
        y="105"
        fontSize="20"
        textAnchor="middle"
        fill="#667eea"
      >
        🐻
      </text>
    </svg>
  )
}

export default QRCode