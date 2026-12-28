import type { Metadata } from "next"
import { LicenseVerification } from "@/components/ui/global/license-verification"

export const metadata: Metadata = {
  title: "Product Verification",
  description:
    "Check the license key of a Biover product you own.",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <LicenseVerification />
      </main>
    </div>
  )
}
