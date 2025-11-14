import Image from "next/image"
import brandsData from "./brandsData"

const Brands = () => {
  const firstBrand = brandsData[0]

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-dark dark:text-white sm:text-4xl md:text-[40px] md:leading-[1.2]">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-base text-body-color dark:text-dark-6">
            We partner with leading organizations across various industries to deliver innovative technology solutions.
          </p>
        </div>

        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="flex items-center justify-center rounded-lg bg-primary/5 px-8 py-12 dark:bg-dark sm:px-10 md:px-[50px] md:py-[60px] xl:p-[70px] 2xl:px-[90px] 2xl:py-[80px]">
              <a
                href={firstBrand.href}
                target="_blank"
                rel="nofollow noreferrer"
                className="relative h-24 w-full max-w-md transition duration-300 hover:opacity-80 sm:h-32 md:h-40"
              >
                <Image
                  src={firstBrand.imageLight || "/placeholder.svg"}
                  alt={firstBrand.name}
                  fill
                  className="hidden object-contain dark:block"
                />
                <Image
                  src={firstBrand.image || "/placeholder.svg"}
                  alt={firstBrand.name}
                  fill
                  className="block object-contain dark:hidden"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Brands
