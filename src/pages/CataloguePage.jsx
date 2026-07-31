import PdfCard from "@/components/PdfCard"
import { catalogues } from "@/data/catalogues"
import { Heart } from "lucide-react"

function CataloguePage() {
  return (
    <div>
      <div className="min-h-[450px] bg-[url('/images/banners/about-banner.webp')] bg-cover flex items-center justify-center">
        <div className="space-y-6">
          <h1 className="primary-font text-3xl md:text-6xl font-bold text-center">
            Catalogue
          </h1>
          <div className="text-[#d97a7a] flex items-center gap-2 justify-center">
            <div className="h-[1px] w-[40px] md:w-[100px] bg-[#d97a7a] rounded"></div>
            <Heart className="fill-current h-4 w-4" />
            <div className="h-[1px] w-[40px] md:w-[100px] bg-[#d97a7a] rounded"></div>
          </div>
          <p className="text-xl md:text-2xl text-center">
            Browse and download our latest catalogues.
          </p>
        </div>
      </div>

      <div className="py-10 px-8">
        <div className="text-center max-w-[600px] mx-auto py-4">
          <p className="md:text-xl">
            Explore our handcrafted collections. Download any catalogue to view
            products, designs, and pricing at your convenience.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          {catalogues.map((ct, index) => (
            <PdfCard key={index} file={ct} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default CataloguePage
