'use client'
import { useState } from 'react'

function DashboardPage() {
  const [name, setName] = useState('')
  return (
    <div>
      <h1>Dashboard</h1>
      <input type='text' value={name} onChange={(e) => setName(e.target.value)} />
      <h3>Hello, {name}</h3>
    </div>
  )
}
export default DashboardPage
