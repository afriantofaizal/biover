import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { PrivacyPolicy } from "@/components/ui/global/privacy-policy"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Biover privacy policy.",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <PrivacyPolicy />
      </main>
      <Footer />
    </div>
  )
}
