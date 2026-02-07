// export const dynamic = 'force-dynamic'

import Product from '@/components/product'
import Reviews from '@/components/reviews'
import { Suspense } from 'react'

function ProductReviews() {
  return (
    <div>
      <h1>Product Reviews</h1>
      <Suspense fallback={<p>Loading products...</p>}>
        <Product />
      </Suspense>
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </div>
  )
}
export default ProductReviews
