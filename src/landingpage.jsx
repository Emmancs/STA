import { useState } from 'react'

export default function LandingPage() {
  const [isDarkMode, setIsDarkMode] = useState(true)

  return (
    <div className={`relative w-full h-screen overflow-hidden font-sans ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={['#5227FF', '#00d9ff', '#7cff67']}
          amplitude={1.2}
          blend={0.5}
          speed={1.0}
        />
      </div>
    </div>
  )
}
