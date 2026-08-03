import { Download, Eye } from "lucide-react"

function PdfCard({ file }) {
  const openPdf = () => {
    window.open(file.url, "_blank")
  }

  return (
    <div className="min-w-[250px] border border-gray-200 p-4 bg-white rounded-xl">
      <div className="h-[150px] border border-gray-200 overflow-hidden rounded-xl">
        <img
          src={file.thumbnail || "/images/pdf-thumbnail.webp"}
          alt="pdf-thumbnail"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="primary-font text-center text-[18px] md:text-xl font-semibold my-4">
          {file.title}
        </h3>
        <div className="flex flex-col gap-2">
          <button
            className="text-primary border rounded-lg py-1 flex items-center justify-center gap-2 duration-150 hover:bg-primary hover:border-transparent hover:text-white"
            onClick={openPdf}
          >
            <Eye size={16} />
            View PDF
          </button>
          <a
            href={file.url}
            download
            className="flex items-center text-white! bg-primary border-primary-hover justify-center gap-2 rounded-lg px-4 py-1 transition hover:bg-primary-hover"
          >
            <Download size={16} />
            Download PDF
          </a>
        </div>
      </div>
    </div>
  )
}

export default PdfCard
