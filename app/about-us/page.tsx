import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { HeroAbout } from "@/components/ui/about-us/hero-about"
import { AboutCompany } from "@/components/ui/about-us/about-company"
import { VisionMission } from "@/components/ui/about-us/vision-mission"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "BIOVER is an independent provider of trusted biometric solutions. We build secure, reliable, and highly scalable systems tailored for governments and modern enterprises worldwide.",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroAbout />
        <AboutCompany />
        <VisionMission />
      </main>
      <Footer />
    </div>
  )
}
