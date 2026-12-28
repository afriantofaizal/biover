import type { Metadata } from "next"
import { Footer } from "@/components/ui/global/footer"
import { SolutionSection } from "@/components/ui/home/solutions"
import { HeroSolutions } from "@/components/ui/solutions/hero-solutions"

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Biover biometric solutions for governments and enterprises.",
}

export default function Page() {
  return (
    <div>
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSolutions />
        <SolutionSection />
      </main>
      <Footer />
    </div>
  )
}
