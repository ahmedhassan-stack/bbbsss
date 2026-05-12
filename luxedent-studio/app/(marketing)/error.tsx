'use client'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-5xl mb-4">⚠️</p>
      <h2 className="text-2xl font-display font-bold text-brand-primary mb-3">Something went wrong</h2>
      <p className="text-brand-muted mb-8">An unexpected error occurred. Please try again.</p>
      <Button onClick={reset}>Try Again</Button>
    </div>
  )
}
