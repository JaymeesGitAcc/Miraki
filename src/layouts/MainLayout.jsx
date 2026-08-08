import {
  Copyright,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { useState } from "react"
import Logo from "@/components/Logo"
import WhatsappIcon from "@/components/icons/WhatsappIcon"
import SocialLinks from "@/components/SocialLinks"
import { openWhatsApp } from "@/utils/socials"

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const date = new Date()
  const currentYear = date.getFullYear()
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER

  const { pathname, hash } = useLocation()
  const activeLink =
    pathname === "/"
      ? !hash
        ? "home"
        : hash.split("").slice(1).join("")
      : pathname.split("").slice(1).join("")

  const closeMenu = () => {
    if (menuOpen) {
      setMenuOpen(false)
    }
  }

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
          <div className="ml-auto">
            <SocialLinks />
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
            <Link
              className={`${activeLink === "home" ? "active" : ""}`}
              to="/"
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              to="/#categories"
              className={`${activeLink === "categories" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Shop
            </Link>
            <Link
              to="/workshops"
              className={`${activeLink === "workshops" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Workshops
            </Link>
            <Link
              to="/catalogue"
              className={`${activeLink === "catalogue" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Catalogue
            </Link>
            <Link
              to="/about"
              className={`${activeLink === "about" ? "active" : ""}`}
              onClick={closeMenu}
            >
              About Us
            </Link>
            <Link
              to="/#footer"
              className={`${activeLink === "footer" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Contact Us
            </Link>
          </nav>
          <div className="actions">
            <button
              className="icon-btn outlined"
              onClick={() => openWhatsApp()}
              aria-label="WhatsApp"
            >
              <WhatsappIcon />
            </button>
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
            <SocialLinks />
          </div>
          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/#categories">Shop</Link>
            <Link to="/workshops">Kids Workshops</Link>
            <Link to="/about">About Us</Link>
            <Link to="/#footer">Contact Us</Link>
          </div>
          <div>
            <h4>Customer Care</h4>
            <Link to="/faqs">FAQs</Link>
            <Link to="/terms-conditions">Terms &amp; Conditions</Link>
            <Link to="/payment-policy">Payment Policy</Link>
            <Link to="/shipping-and-delivery">Shipping &amp; Delivery</Link>
            <Link to="/returns-refunds-policy">Returns &amp; Refunds</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <p>
              <Phone /> {phone.split("").slice(2).join("")}
            </p>
            <p>
              <Mail /> meraki.by.chhavi@gmail.com
            </p>
            <p>
              <MapPin /> India
            </p>
            <button className="whatsapp-btn" onClick={() => openWhatsApp()}>
              <WhatsappIcon className="h-4 w-4" />
              Chat on WhatsApp
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center py-2">
          <div className="flex items-center gap-1 text-[11px] text-[#c96868]">
            <Copyright size={14} /> {currentYear} Meraki By Chhavi. All Rights
            Reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
