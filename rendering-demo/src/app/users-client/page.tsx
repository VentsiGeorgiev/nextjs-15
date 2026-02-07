'use client'
import { useEffect, useState } from 'react'

type User = {
  id: number
  name: string
  username: string
  email: string
  phone: string
}

export default function UsersClient() {
  const [users, setUsers] = useState<User[]>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')

        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('An unknown error occurred')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  if (error) {
    return <h1>{error}</h1>
  }

  return (
    <>
      <h3>User details</h3>
      <ul className='space-y-4 p-4 flex flex-wrap'>
        {users?.map((u) => (
          <li className='p-4' key={u.id}>
            <p>name{u.name}</p>
            <p>email: {u.email}</p>
            <p>phone{u.phone}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
