import FacebookIcon from "@/components/icons/FacebookIcon"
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
        href="#"
        className="flex items-center justify-center h-7 w-7 rounded-lg border border-[#d97a7a]"
      >
        <FacebookIcon className="h-4 w-4 text-[#d97a7a]" />
      </a>
      <a
        href="#"
        className="flex items-center justify-center h-7 w-7 rounded-lg border border-[#d97a7a]"
      >
        <InstagramIcon className="h-4 w-4 text-[#d97a7a]" />
      </a>
    </div>
  )
}

export default SocialLinks
