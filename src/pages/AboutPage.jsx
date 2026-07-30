import { Heart, HeartIcon } from "lucide-react"

function AboutPage() {
  return (
    <div>
      <div className="about min-h-[500px] bg-[url('/images/banners/about-banner.webp')] bg-cover bg-center flex items-center justify-center">
        <div className="flex flex-col-reverse items-center max-w-[1200px] mx-auto h-full md:gap-10 md:flex-row">
          <section className="md:min-w-[500px]">
            <article className="about-text p-4 space-y-4">
              <h1 className="text-center md:text-left">
                About Meraki <br />
                <span>by Chhavi</span>
              </h1>
              <div className="heart-underline text-[#d97a7a] flex items-center justify-center gap-2 md:justify-start">
                <div className="h-[1px] w-[40px] md:w-[100px] bg-[#d97a7a] rounded"></div>
                <Heart className="fill-current h-4 w-4" />
                <div className="h-[1px] w-[40px] md:w-[100px] bg-[#d97a7a] rounded"></div>
              </div>
              <div className="max-w-[350px] text-center text-sm md:text-base md:text-left">
                <p>
                  Meraki is a special place where creativity comes to life. Each
                  piece is thoughtfully handmade to add warmth, beauty and
                  meaning to your everyday moments.
                </p>
              </div>
            </article>
          </section>
          <section>
            <div className="about-pic w-[150px] h-[200px] md:w-[300px] md:h-[400px] rounded-full overflow-hidden">
              <img
                src="/images/image-chhavi.jpeg"
                alt="Chhavi"
                className="scale-130 translate-y-4 translate-x-2 md:translate-y-10 md:translate-x-5"
              />
            </div>
          </section>
        </div>
      </div>

      <section className="our-story-section">
        <div className="flex items-center py-15 px-10 md:gap-8">
          <div className="hidden md:block w-[620px] h-[300px] overflow-hidden bg-[url('/images/vase-and-flowers.webp')] bg-cover rounded-xl"></div>
          <article>
            <div className="flex flex-col">
              <h1 className="our-story-heading">Our Story</h1>
              <div className="heart-underline text-[#d97a7a] flex items-center gap-2">
                <div className="h-[1px] w-[40px] bg-[#d97a7a] rounded"></div>
                <Heart className="fill-current h-4 w-4" />
                <div className="h-[1px] w-[40px] bg-[#d97a7a] rounded"></div>
              </div>
            </div>

            <div className="space-y-4 text-md md:text-lg">
              <p>
                Meraki began with a simple belief - the handmade creations carry
                emotions that massed-produced items never can.
              </p>
              <p>
                What started as a small passion project soon turned into a
                journey of creating unique, meaningful and personalized
                treasures for every occassion.
              </p>
              <p>
                From the choice of material to the smallest detail, every
                creation at Meraki is made with patience, care and a whole lot
                of love.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
