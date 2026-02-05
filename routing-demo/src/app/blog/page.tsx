async function Blog() {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve('delay')
    }, 2000)
  })
  return <div>Blog page</div>
}
export default Blog
