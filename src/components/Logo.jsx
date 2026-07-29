import { Link } from "react-router-dom"

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center justify-center w-[120px] md:w-[200px] overflow-hidden"
    >
      <img
        src="/images/branding/logo.webp"
        alt="Meraki by Chhavi"
        className="scale-120 object-cover"
      />
    </Link>
  )
}

export default Logo
