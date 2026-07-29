import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react"
import { Link, Outlet } from "react-router-dom"
import { useState } from "react"
import Logo from "@/components/Logo"

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const date = new Date()
  const currentYear = date.getFullYear()
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER
  return (
    <div className="site-shell">
      <div className="utility">
        <div className="utility-inner">
          <span>
            <Heart /> Handcrafted with Love
          </span>
          <span>
            <Truck /> Pan India Delivery
          </span>
          <span>
            <ShieldCheck /> Secure Packaging
          </span>
          <div className="socials">
            <b>◎</b>
            <b>f</b>
            <span className="social-wa">◔</span>
          </div>
        </div>
      </div>
      <header className="header" id="home">
        <div className="header-inner">
          <Logo />
          <button
            className="icon-btn mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? "nav nav-open" : "nav"}>
            <Link className="" to="/">
              Home
            </Link>
            <Link to="/#categories">
              Shop <ChevronDown />
            </Link>
            <Link to="/#workshops">Workshops</Link>
            <Link to="/#about">About Us</Link>
            <Link to="/#footer">Contact Us</Link>
          </nav>
          <div className="actions">
            <a className="icon-btn outlined" href="#" aria-label="WhatsApp">
              ◔
            </a>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer id="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              Handcrafted treasures for your home, gifts and celebrations. Made
              with love, just for you!
            </p>
            <div className="footer-social">
              <span>◎</span>
              <span>f</span>
              <span>◔</span>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#categories">Shop</a>
            <a href="#workshops">Kids Workshops</a>
            <a href="#about">About Us</a>
            <a href="#footer">Contact Us</a>
          </div>
          <div>
            <h4>Customer Care</h4>
            <a href="#">FAQs</a>
            <a href="#">Shipping &amp; Delivery</a>
            <a href="#">Returns &amp; Refunds</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <p>
              <Phone /> {phone.split("").slice(2).join("")}
            </p>
            <p>✉ hello@merakibychhavi.com</p>
            <p>
              <MapPin /> India
            </p>
            <a className="whatsapp-btn footer-wa" href="#">
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="copyright container">
          <span>© {currentYear} Meraki By Chhavi. All Rights Reserved.</span>
          <span>♥</span>
          <span>Made with love ♡</span>
        </div>
      </footer>
    </div>
  )
}
