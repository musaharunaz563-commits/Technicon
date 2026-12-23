
import React, { useState } from 'react'
import img from "../../assets/homeimg/Vector.png"

function Quotation() {

  const initialFormData = {
    gadgetType: "",
    gadgetBrand: "",
    gadgetModel: "",
    faultType: "",
    additionalInfo: "",
    email: "",
    phone: "",
    contactMethod: ""
  }

  const [formData, setFormData] = useState(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({
    type: "",
    text: ""
  })

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))

    setMessage({ type: "", text: "" })
  }

  // Reset form
  const handleReset = () => {
    setFormData(initialFormData)
    setMessage({ type: "", text: "" })
  }

  // Submit quotation
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)
    setMessage({ type: "", text: "" })

    try {
      const response = await fetch("/api/quotations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error("Failed to submit quotation")
      }

      setMessage({
        type: "success",
        text: "Your quotation request has been submitted successfully!"
      })

      setFormData(initialFormData)

    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong. Please try again later."
      })

      console.error("Quotation error:", error)

    } finally {
      setIsSubmitting(false)
    }
  }

  // Reusable styles
  const inputStyle =
    "w-full border border-[#8BA7B5] rounded-[4px] px-3 py-3 text-sm outline-none focus:border-[#005B83] bg-white"

  const labelStyle =
    "block text-[13px] text-gray-800 mb-2"

  return (
    <div className="w-full pb-20">

      {/* Hero Section */}
      <div className="relative w-full text-white">

        <img
          src={img}
          alt="Quotation background"
          className="w-full h-[420px] object-cover"
        />

        <div className="absolute top-0 left-0 w-full flex flex-col items-center text-center pt-10 md:pt-14 px-5">

          <h1 className="text-[28px] md:text-[40px] font-bold mb-2">
            Request for a Repair Quotation
          </h1>

          <p className="text-[17px] md:text-[22px] max-w-[450px] leading-tight">
            Fill this form to get a quotation in short period of time
          </p>

        </div>
      </div>

      {/* Form Section */}
      <div className="relative z-10 w-[100%] md:w-[80%] mx-auto -mt-[170px]">

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md px-6 md:px-14 py-12 rounded-sm grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5"
        >

          {/* Gadget Type */}
          <div>
            <label className={labelStyle} htmlFor="gadgetType">
              Gadget type
            </label>

            <select
              id="gadgetType"
              name="gadgetType"
              value={formData.gadgetType}
              onChange={handleChange}
              required
              className={inputStyle}
            >
              <option value="">Select option</option>
              <option value="Smartphone">Smartphone</option>
              <option value="Laptop">Laptop</option>
              <option value="Tablet">Tablet</option>
              <option value="Desktop">Desktop</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Gadget Brand */}
          <div>
            <label className={labelStyle} htmlFor="gadgetBrand">
              Gadget brand
            </label>

            <select
              id="gadgetBrand"
              name="gadgetBrand"
              value={formData.gadgetBrand}
              onChange={handleChange}
              required
              className={inputStyle}
            >
              <option value="">Select option</option>
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="HP">HP</option>
              <option value="Dell">Dell</option>
              <option value="Lenovo">Lenovo</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Gadget Model */}
          <div>
            <label className={labelStyle} htmlFor="gadgetModel">
              Gadget model
            </label>

            <select
              id="gadgetModel"
              name="gadgetModel"
              value={formData.gadgetModel}
              onChange={handleChange}
              required
              className={inputStyle}
            >
              <option value="">Select option</option>
              <option value="iPhone">iPhone</option>
              <option value="Galaxy">Samsung Galaxy</option>
              <option value="MacBook">MacBook</option>
              <option value="Pavilion">HP Pavilion</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Fault Type */}
          <div>
            <label className={labelStyle} htmlFor="faultType">
              Fault type
            </label>

            <select
              id="faultType"
              name="faultType"
              value={formData.faultType}
              onChange={handleChange}
              required
              className={inputStyle}
            >
              <option value="">Select option</option>
              <option value="Broken Screen">Broken Screen</option>
              <option value="Battery Problem">Battery Problem</option>
              <option value="Charging Problem">Charging Problem</option>
              <option value="Software Problem">Software Problem</option>
              <option value="Water Damage">Water Damage</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Additional Information */}
          <div className="md:col-span-2">
            <label className={labelStyle} htmlFor="additionalInfo">
              Additional information
            </label>

            <textarea
              id="additionalInfo"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              placeholder="Type here..."
              rows="5"
              className={`${inputStyle} resize-none`}
            />
          </div>

          {/* Email */}
          <div>
            <label className={labelStyle} htmlFor="email">
              Email address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Type email address"
              required
              className={inputStyle}
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelStyle} htmlFor="phone">
              Phone number
            </label>

            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Type phone number"
              required
              className={inputStyle}
            />
          </div>

          {/* Contact Method */}
          <div>
            <label className={labelStyle} htmlFor="contactMethod">
              How will you like to be reached?
            </label>

            <select
              id="contactMethod"
              name="contactMethod"
              value={formData.contactMethod}
              onChange={handleChange}
              required
              className={inputStyle}
            >
              <option value="">Select option</option>
              <option value="Email">Email</option>
              <option value="Phone call">Phone call</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>
          </div>

          {/* Success / Error Message */}
          {message.text && (
            <div className={`md:col-span-2 p-3 rounded text-sm ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}>
              {message.text}
            </div>
          )}

          {/* Buttons */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 mt-1">

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-[#005B83] hover:bg-[#004665] disabled:bg-gray-400 text-white py-3 rounded-[4px] font-medium transition duration-300"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={isSubmitting}
              className="border border-[#005B83] text-[#005B83] hover:bg-gray-100 py-3 px-6 rounded-[4px] transition duration-300"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default Quotation
