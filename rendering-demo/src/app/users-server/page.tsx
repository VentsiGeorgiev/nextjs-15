type User = {
  id: number
  name: string
  username: string
  email: string
  phone: string
}

export default async function UsersServer() {
  await new Promise((resolve) => setTimeout(resolve, 3000))
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  // simulate error
  // const response = await fetch('https://jsonplaceholder.typicode.com/usersXXXXX')
  const data: User[] = await response.json()
  console.log(data)

  return (
    <>
      <h3>User details (server component fetching)</h3>
      <ul className='space-y-4 p-4 flex flex-wrap'>
        {data?.map((u) => (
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
