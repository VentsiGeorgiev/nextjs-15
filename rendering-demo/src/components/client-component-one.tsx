'use client'

import { useState } from 'react'
import ServerComponentOne from './server-component-one'

export default function ClientComponentOne({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState('batman')
  return (
    <>
      <h2>Client Component One</h2>
      {children}
      {/* <ServerComponentOne /> */}
    </>
  )
}
