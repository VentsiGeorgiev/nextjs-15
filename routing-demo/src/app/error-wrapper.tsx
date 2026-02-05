'use client'
import { useState } from 'react'

interface WrapperProps {
  children: React.ReactNode
}

const ErrorSimulator = ({ message = 'an error occurred' }: { message?: string }) => {
  const [error, setError] = useState(false)

  if (error) {
    throw new Error(message)
  }

  return <button onClick={() => setError(true)}>simulate error</button>
}

export const ErrorWrapper = ({ children }: WrapperProps) => {
  return (
    <div>
      Simulate an error
      <div>{children}</div>
      <ErrorSimulator></ErrorSimulator>
    </div>
  )
}
