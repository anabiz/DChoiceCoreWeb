"use client"

import Image from "next/image"
import SectionTitle from "../Common/SectionTitle"

export default function Video() {
  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28 bg-gray-50 dark:bg-gray-dark">
      <div className="container">
        <SectionTitle
          title="See Our Solutions in Action"
          paragraph="Watch how our technology solutions have helped businesses transform their operations and achieve digital excellence."
          center
          mb="80px"
        />
      </div>
      <div className="relative overflow-hidden">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[770px] overflow-hidden rounded-md shadow-lg">
              <div className="relative aspect-[16/9]">
                <Image
                  src="/images/video/image.jpg"
                  alt="Diverse team of technology professionals collaborating"
                  className="object-cover"
                  fill
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 left-0 z-[-1] h-full w-full">
          {/* Custom shape with company color */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1200 400"
            preserveAspectRatio="none"
            className="text-primary/10"
          >
            <path d="M0,400 L200,350 C400,300 800,200 1200,250 L1200,400 L0,400 Z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  )
}
