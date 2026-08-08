import {
  ChevronRight,
  CirclePlay,
  Heart,
  PackageCheck,
  ShoppingBag,
  Truck,
} from "lucide-react"
import ProductCard from "@/components/ProductCard"
import { Link } from "react-router-dom"
import { categories } from "@/data/categories"
import { products } from "@/data/products"
import SpecialTitle from "@/components/SpecialTitle"

const featuredProducts = products.filter((product) => product.featured)

function Home() {
  return (
    <div>
      <section
        className={`hero bg-background bg-[url("/images/banners/hero-banner.webp")] bg-cover bg-center`}
        id="hero"
      >
        <div className="hero-copy">
          <p className="eyebrow">Handmade. Heartmade.</p>
          <h1 className="text-3xl md:text-5xl">
            Handcrafted
            <br />
            Creations for
            <br />
            <em>Every Occasion</em>
          </h1>
          <p className="lead">
            Unique handmade gifts, decor and more
            <br className="desktop-only" /> to make every moment special.
          </p>
          <div className="hero-buttons">
            <Link to="/catalogue" className="primary-btn" href="#featured">
              Explore Collection
            </Link>
            <Link className="secondary-btn" to="/about">
              <CirclePlay /> Our Story
            </Link>
          </div>
        </div>
      </section>

      <section
        className="categories container scroll-mt-20 md:scroll-mt-28"
        id="categories"
      >
        <SpecialTitle>Shop by Category</SpecialTitle>
        <div className="category-layout">
          <div className="category-grid">
            {categories.map(({ id, name, slug, icon }) => (
              <Link
                to={`/categories/${slug}`}
                className="flex flex-col items-center gap-1"
                key={id}
              >
                <div className="h-16 w-16 md:w-25 md:h-25 rounded-full overflow-hidden flex items-center justify-center border border-gray-100 text-center shadow shadow-primary duration-150 hover:-translate-y-1">
                  <img
                    src={icon}
                    alt={name}
                    className="object-cover scale-110"
                  />
                </div>
                <span className="text-xs md:text-sm font-sembibold text-center">
                  {name}
                </span>
              </Link>
            ))}
          </div>
          <aside className="kids-aside">
            <div>
              <h3>Kids Workshops</h3>
              <p>
                Offline &amp; Online
                <br />
                Fun, creative and
                <br />
                hands-on learning
                <br />
                for kids.
              </p>
              <Link to="/workshops">
                Explore Workshops <ChevronRight />
              </Link>
            </div>
            <span className="kid-emoji">🎨</span>
          </aside>
        </div>
      </section>

      <section className="featured" id="featured">
        <div className="container">
          <div className="section-heading">
            <SpecialTitle>Featured Creations</SpecialTitle>
          </div>
          <div className="product-grid">
            {featuredProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="workshops container" id="workshops">
        <SpecialTitle>Kids Workshops</SpecialTitle>
        <div className="workshop-grid">
          <article className="workshop-card cool">
            <div>
              <h3>Offline Workshops</h3>
              <p>
                Join our in-person workshops and let your kids explore their
                creativity with fun activities.
              </p>
              <Link className="secondary-btn compact" to="/workshops">
                Know More <ChevronRight />
              </Link>
            </div>
            <div className="workshop-image-container">
              <img
                src="/images/workshop/workshop-001.jpeg"
                alt="Children crafting together"
              />
            </div>
          </article>
          <article className="workshop-card warm">
            <div>
              <h3>Online Workshops</h3>
              <p>
                Join from the comfort of your home. Creative learning made easy
                and exciting!
              </p>
              <Link className="secondary-btn compact" to="/workshops">
                Know More <ChevronRight />
              </Link>
            </div>
            <div className="workshop-image-container">
              <img
                src="/images/workshop/online-workshop-001.webp"
                alt="Online creative workshop"
              />
            </div>
          </article>
        </div>
      </section>

      <section className="benefits">
        <div className="container benefit-grid">
          <span>
            <Heart />{" "}
            <b>
              Handmade
              <br />
              With Love
            </b>
          </span>
          <span>
            <PackageCheck />{" "}
            <b>
              Premium Quality
              <br />
              You Can Trust
            </b>
          </span>
          <span>
            <ShoppingBag />{" "}
            <b>
              Custom Orders
              <br />
              Available
            </b>
          </span>
          <span>
            <Truck />{" "}
            <b>
              Pan India Delivery
              <br />
              Safe &amp; Reliable
            </b>
          </span>
        </div>
      </section>
    </div>
  )
}

export default Home
