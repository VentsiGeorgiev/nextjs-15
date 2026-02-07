type Post = {
  userId: number
  id: number
  title: string
  body: string
}

type Album = {
  userId: number
  id: number
  title: string
}

async function getUserPosts(userId: string) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
  const data = await response.json()
  return data
}
async function getAlbums(userId: string) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/albums?userId=${userId}`)
  const data = await response.json()
  return data
}

export default async function UserProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  console.log('id', id)

  const postsData = getUserPosts(id)
  const dataAlbums = getAlbums(id)

  const [posts, albums] = await Promise.all([postsData, dataAlbums])
  console.log(posts)
  console.log(albums)

  return (
    <div className='p-4 max-w-7xl mx-auto'>
      <h1 className='text-3xl font-extrabold mb-8'>User Profile</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        <div>
          <h2 className='text-2xl font-bold mb-4'>Posts</h2>
          <div className='space-y-4'>
            {posts.map((p: Post) => (
              <div key={p.id} className='bg-white shadow-md rounded-lg p-6'>
                <h3 className='text-lg font-bold mb-3 text-gray-800 leading-tight'>{p.title}</h3>
                <p className='text-gray-600 mb-4 leading-relaxed'>{p.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2>Albums</h2>
          <div className='space-y-4'>
            {albums.map((a: Album) => (
              <div key={a.id}>
                <p>{a.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
