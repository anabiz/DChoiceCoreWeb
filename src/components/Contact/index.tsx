"use client"

import { useState } from "react"
import NewsLatterBox from "./NewsLatterBox"
import { useToast } from "@/hooks/use-toast"

const Contact = () => {
  const { toast } = useToast()
  console.log("Toast hook initialized:", toast)
  
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    projectDetails: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    console.log("[v0] Form submitted with data:", formData)

    try {
      const response = await fetch("https://api.dchoicemart.com/api/v2/Contact/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      console.log("API response:", data)

      if (data.success) {
        console.log("Showing success toast")
        toast({
          title: "Success!",
          description: data.message || "Thank you! We'll get back to you soon.",
        })
        // Reset form
        setFormData({
          name: "",
          companyName: "",
          email: "",
          projectDetails: "",
        })
      } else {
        console.log("Showing error toast")
        toast({
          title: "Error",
          description: data.message || "Something went wrong. Please try again.",
        })
      }
    } catch (error) {
      console.log("[v0] Error caught:", error)
      toast({
        title: "Error",
        description: "Failed to submit form. Please try again later.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 lg:w-7/12 xl:w-8/12">
            <div
              className="mb-12 rounded-lg bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]"
              data-wow-delay=".15s"
            >
              <h2 className="mb-3 text-2xl font-bold text-black dark:text-white sm:text-3xl lg:text-2xl xl:text-3xl">
                Get in Touch with Our Experts
              </h2>
              <p className="mb-12 text-base font-medium text-body-color">
                Have questions about our technology solutions? Our team will respond within 24 hours.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="-mx-4 flex flex-wrap">
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label htmlFor="name" className="mb-3 block text-sm font-medium text-dark dark:text-white">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label htmlFor="email" className="mb-3 block text-sm font-medium text-dark dark:text-white">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                        className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <div className="mb-8">
                      <label htmlFor="companyName" className="mb-3 block text-sm font-medium text-dark dark:text-white">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        required
                        placeholder="Enter your company name"
                        className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <div className="mb-8">
                      <label htmlFor="projectDetails" className="mb-3 block text-sm font-medium text-dark dark:text-white">
                        Project Details
                      </label>
                      <textarea
                        name="projectDetails"
                        id="projectDetails"
                        rows={5}
                        value={formData.projectDetails}
                        onChange={handleChange}
                        required
                        placeholder="Tell us about your project requirements"
                        className="border-stroke w-full resize-none rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      ></textarea>
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="rounded-lg bg-[#F35C7A] px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-[#F35C7A]/90 disabled:opacity-50 disabled:cursor-not-allowed dark:shadow-submit-dark"
                    >
                      {isSubmitting ? "Submitting..." : "Schedule Consultation"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <NewsLatterBox />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
