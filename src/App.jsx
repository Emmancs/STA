import React from 'react'
import Background from './component/bg'
import LoginCard from './component/logincard'

function App() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <Background />
      <LoginCard />
    </div>
  )
}

export default App
