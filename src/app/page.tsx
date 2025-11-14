import AboutSectionOne from "@/src/components/About/AboutSectionOne"
import AboutSectionTwo from "@/src/components/About/AboutSectionTwo"
import Brands from "@/src/components/Brands"
import ScrollUp from "@/src/components/Common/ScrollUp"
import Contact from "@/src/components/Contact"
import Features from "@/src/components/Features"
import Hero from "@/src/components/Hero"
import Testimonials from "@/src/components/Testimonials"
import Video from "@/src/components/Video"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "DChoiceCore | Innovative AI Technology Solutions for Enterprises",
  description:
    "Comprehensive technology services including AI & Data Science, Cloud Infrastructure, Cybersecurity, Software Engineering, B2B Integrations, IoT Solutions, and Digital Transformation.",
  keywords:
    "technology solutions, AI, cloud computing, cybersecurity, software development, digital transformation, enterprise technology",
}

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <Video />
      <Brands />
      <AboutSectionOne />
      <AboutSectionTwo />
      <Testimonials />
      {/* <Pricing /> */}
      <Contact />
    </>
  )
}
