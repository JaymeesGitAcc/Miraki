import { Link } from "react-router-dom"

function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="Meraki home">
      <div className="hidden md:block h-25 w-25 overflow-hidden object-fit">
        <img
          src="/images/branding/miraki-branding-logo.webp"
          alt="brand-logo"
          loading="lazy"
        />
      </div>
      <span className="">
        <b>Meraki</b>
        <small>By Chhavi</small>
      </span>
    </Link>
  )
}

export default Wordmark
