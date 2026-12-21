import React, { useState } from 'react'
import img from "../assets/tweezers.png"
import { useNavigate, Link } from 'react-router-dom'
import { AiOutlineHome } from "react-icons/ai";
function Signup() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setServerError('')
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name is too short'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    } else if (!/[A-Za-z]/.test(formData.password) || !/\d/.test(formData.password)) {
      newErrors.password = 'Password must contain letters and numbers'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setServerError('')

    try {
      // Replace with your real endpoint
      const response = await fetch('https://your-api.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // confirmPassword is only for the client, so don't send it
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not create account')
      }

      // Account created, send the user to login
      navigate('/login')
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = (field) =>
    `border-2 outline-blue-500 w-full py-2 px-3 rounded-md text-base ${
      errors[field] ? 'border-red-500' : 'border-gray-500'
    }`

  const labelClass = 'block text-base sm:text-xl mb-1'

  return (
    <div className='min-h-screen grid grid-cols-1 lg:grid-cols-2'>
      {/* Form side */}
      <div className='flex items-center px-6 sm:px-10 lg:px-16 py-8 sm:py-2'>
        <div className='w-full max-w-md mx-auto lg:mx-0'>
          <h1 className='font-semibold text-[26px] sm:text-[30px] font-[Neulis_Alt] text-blue-800'>
            Let’s get started
          </h1>
          <p className='text-gray-600 text-lg sm:text-2xl mb-6'>
            Register for a new account to get started.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {serverError && (
              <p className='bg-red-100 text-red-600 text-sm p-2 rounded-md mb-4'>
                {serverError}
              </p>
            )}

            {/* Full name */}
            <div className='mb-4'>
              <label className={labelClass} htmlFor="fullName">Full Name</label>
              <input
                className={inputClass('fullName')}
                placeholder='Enter your full name'
                type="text"
                name="fullName"
                id="fullName"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
              />
              {errors.fullName && <p className='text-red-500 text-sm mt-1'>{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div className='mb-4'>
              <label className={labelClass} htmlFor="email">Email</label>
              <input
                className={inputClass('email')}
                placeholder='Enter email address'
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
              />
              {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email}</p>}
            </div>

            {/* Password */}
            <div className='mb-4'>
              <label className={labelClass} htmlFor="password">Password</label>
              <div className='relative'>
                <input
                  placeholder='Create a password'
                  className={`${inputClass('password')} pr-16`}
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-500 hover:underline'
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password}</p>}
            </div>

            {/* Confirm password */}
            <div className='mb-6'>
              <label className={labelClass} htmlFor="confirmPassword">Confirm Password</label>
              <input
                placeholder='Re-enter your password'
                className={inputClass('confirmPassword')}
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />
              {errors.confirmPassword && (
                <p className='text-red-500 text-sm mt-1'>{errors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className='bg-blue-800 text-white w-full py-2.5 px-4 rounded-md hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed'
            >
              {loading ? 'Creating account...' : 'Sign up'}
            </button>
          </form>
          <div className='mt-6 flex justify-between  items-baseline gap-2 '>
          <p className='text-gray-600 text-sm sm:text-base mt-6'>
            Already have an account?{' '}
            <Link to='/login' className='text-blue-500 hover:underline'>
              Login here
            </Link>
          </p>
          <br /><br />
          <p className='text-blue-800 text-center hover:text-blue-600 text-[18px] hover:underline'>
            <Link to='/'><AiOutlineHome /></Link>
          </p></div>
        </div>
      </div>

      {/* Image side: hidden below lg */}
      <div className='hidden lg:block relative'>
        <img
          className='absolute inset-0 w-full h-full object-cover'
          src={img}
          alt="Sign up illustration"
        />
      </div>
    </div>
  )
}

export default Signup