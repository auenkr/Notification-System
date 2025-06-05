import Hero from "@/components/landing/hero"
import Features from "@/components/landing/features"
import HowItWorks from "@/components/landing/how-it-works"
import Pricing from "@/components/landing/pricing"
import Testimonials from "@/components/landing/testimonials"
import Cta from "@/components/landing/cta"

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <Cta />
    </main>
  )
}
