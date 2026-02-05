import { notFound } from 'next/navigation'

function getRandomNumber(count: number) {
  return Math.floor(Math.random() * count)
}

async function Reviews({ params }: { params: Promise<{ productId: string; reviewId: string }> }) {
  const { productId, reviewId } = await params

  if (parseInt(reviewId) > 1000) {
    notFound()
  }

  const random = getRandomNumber(2)

  if (random === 1) {
    throw new Error('Error loading review ')
  }

  return (
    <div>
      Review: {reviewId} for product {productId}
    </div>
  )
}
export default Reviews
