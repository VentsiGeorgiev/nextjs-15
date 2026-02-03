async function Doc({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  if (slug?.length === 2) {
    return (
      <div>
        Viewing docs for feature {slug[0]} and concept {slug[1]}
      </div>
    )
  } else if (slug?.length === 1) {
    return <div>Viewing docs for feature {slug[0]}</div>
  }

  return <h1>Docs page</h1>
}
export default Doc
