import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { Contact } from "@/components/ui/contact/contact"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Drop us a line, we will contact you within 24 hours",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
