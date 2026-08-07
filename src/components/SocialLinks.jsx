import InstagramIcon from "@/components/icons/InstagramIcon"
import WhatsappIcon from "@/components/icons/WhatsappIcon"

function SocialLinks() {
  return (
    <div className="flex items-center gap-1">
      <a
        href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`}
        className="flex items-center justify-center h-7 w-7 rounded-lg border border-[#d97a7a]"
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsappIcon className="h-4 w-4 text-[#d97a7a]" />
      </a>
      <a
        href="https://www.instagram.com/meraki.by.chhavi?igsh=ZnJucWZvbWZiYWM0"
        className="flex items-center justify-center h-7 w-7 rounded-lg border border-[#d97a7a]"
        target="_blank"
        rel="noopener noreferrer"
      >
        <InstagramIcon className="h-4 w-4 text-[#d97a7a]" />
      </a>
    </div>
  )
}

export default SocialLinks
