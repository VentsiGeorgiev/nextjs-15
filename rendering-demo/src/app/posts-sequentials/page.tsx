import { Suspense } from 'react'
import Author from './author'

type Post = {
  userId: number
  id: number
  title: string
  body: string
}

export default async function PostsSequential() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts')
  const posts: Post[] = await response.json()

  const filteredPosts = posts.filter((post) => post.id % 10 === 1)

  return (
    <section>
      {filteredPosts.map((p) => (
        <div key={p.id}>
          <h2>{p.title}</h2>
          <p>{p.body}</p>
          <Suspense fallback={<p>Loading author...</p>}>
            <Author userId={p.userId} />
          </Suspense>
        </div>
      ))}
    </section>
  )
}
