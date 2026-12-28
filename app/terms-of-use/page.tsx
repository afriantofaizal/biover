import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { TermsOfUse } from "@/components/ui/global/terms-of-use"

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Read the Biover terms of use.",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <TermsOfUse />
      </main>
      <Footer />
    </div>
  )
}
