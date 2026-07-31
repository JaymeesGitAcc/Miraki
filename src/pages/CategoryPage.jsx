import PlaceholderCategory from "@/components/PlaceholderCategory"
import ProductCard from "@/components/ProductCard"
import SpecialTitle from "@/components/SpecialTitle"
import { categories } from "@/data/categories"
import { products } from "@/data/products"
import { useParams } from "react-router-dom"

function CategoryPage() {
  const { slug } = useParams()

  const filteredProducts = products.filter(
    (product) => product.category === slug,
  )

  const pageTitle = categories.find(c => c.slug === slug)?.name || "Title";

  if (filteredProducts.length === 0) return <PlaceholderCategory />

  return (
    <div className="min-h-[500px] bg-white p-4">
      <div className="py-6">
        <SpecialTitle>{pageTitle}</SpecialTitle>
      </div>
      <div className="flex justify-center gap-6 flex-wrap">
        {filteredProducts.map((product, index) => (
          <ProductCard key={index} product={product} className="w-[300px]" />
        ))}
      </div>
    </div>
  )
}

export default CategoryPage
