'use client'

import { useState } from 'react'

export default function ClientComponentTwo() {
  const [name, setName] = useState('batman')
  return (
    <>
      <h2>Client Component Two</h2>
      <ClientComponentTwo />
    </>
  )
}
