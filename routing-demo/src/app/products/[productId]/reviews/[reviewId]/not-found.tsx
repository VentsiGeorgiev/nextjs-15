'use client'

import { usePathname } from 'next/navigation'

function NotFoundViewPage() {
  const pathName = usePathname()
  const productId = pathName.split('/')[2]
  const reviewId = pathName.split('/')[4]
  return (
    <h1>
      Review {reviewId} not found for product {productId}
    </h1>
  )
}
export default NotFoundViewPage
