"use client"

import { useEffect, useState } from "react"

export function Loader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 30)

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => {
      clearTimeout(timer)
      clearInterval(progressInterval)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C3B57] overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#496D89] rounded-full opacity-20 animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#2E5470] rounded-full opacity-20 animate-float [animation-delay:1s]" />
        <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-[#D8C7BE] rounded-full opacity-10 animate-float [animation-delay:0.5s]" />
      </div>

      <div className="relative z-10 text-center">
        {/* Geometric loader animation */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-[#D8C7BE] border-t-transparent rounded-full animate-spin" />
          <div className="absolute inset-2 border-4 border-[#496D89] border-b-transparent rounded-full animate-spin [animation-direction:reverse] [animation-duration:1.5s]" />
          <div className="absolute inset-4 border-4 border-[#2E5470] border-l-transparent rounded-full animate-spin [animation-duration:2s]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-[#D8C7BE] rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-64 h-2 bg-[#2E5470] rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-[#D8C7BE] transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[#D8C7BE] mt-4 text-lg font-medium">{progress}%</p>
      </div>
    </div>
  )
}
