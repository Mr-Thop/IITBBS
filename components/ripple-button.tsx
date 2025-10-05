"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useState, useRef, type MouseEvent } from "react"
import { cn } from "@/lib/utils"

interface RippleButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode
}

interface Ripple {
  x: number
  y: number
  size: number
  id: number
}

export function RippleButton({ children, className, onClick, ...props }: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([])
  const buttonRef = useRef<HTMLButtonElement>(null)

  const createRipple = (event: MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2

    const newRipple: Ripple = {
      x,
      y,
      size,
      id: Date.now(),
    }

    setRipples((prev) => [...prev, newRipple])

    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== newRipple.id))
    }, 600)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    createRipple(event)
    onClick?.(event)
  }

  return (
    <Button ref={buttonRef} className={cn("relative overflow-hidden", className)} onClick={handleClick} {...props}>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ripple pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
      {children}
    </Button>
  )
}
