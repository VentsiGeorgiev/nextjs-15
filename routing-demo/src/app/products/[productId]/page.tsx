import { Metadata } from 'next'

type Props = { params: Promise<{ productId: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const id = (await params).productId
  return {
    title: `Product ${id}`,
  }
}

async function ProductDetails({ params }: Props) {
  const productId = (await params).productId
  return <div>Details about products - {productId}</div>
}
export default ProductDetails
