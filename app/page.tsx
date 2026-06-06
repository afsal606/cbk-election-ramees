import { LanguageProvider } from "@/components/language-provider"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Manifesto } from "@/components/manifesto"
import { Vision } from "@/components/vision"
import { WhyVote } from "@/components/why-vote"
import { Testimonials } from "@/components/testimonials"
import { Countdown } from "@/components/countdown"
import { VoteSection } from "@/components/vote-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <LanguageProvider>
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <About />
        <Manifesto />
        <Vision />
        <WhyVote />
        <Testimonials />
        <Countdown />
        <VoteSection />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
