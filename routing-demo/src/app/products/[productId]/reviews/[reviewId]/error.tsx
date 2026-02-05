'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'

function ErrorBoundary({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter()
  const reload = () => {
    startTransition(() => {
      router.refresh()
      reset()
    })
  }
  return (
    <>
      <p>{error.message}</p>
      <button onClick={() => reload()}>Try again</button>
    </>
  )
}
export default ErrorBoundary
