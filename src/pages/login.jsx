import React, { useState } from 'react'
import img from "../assets/tweezers.png"
import { useNavigate, Link } from 'react-router-dom'
import { AiOutlineHome } from "react-icons/ai";

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ email: '', password: '' })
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
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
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
      const response = await fetch('https://your-api.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password')
      }

      localStorage.setItem('token', data.token)
      // navigate('/dashboard')
      console.log('Login successful', data)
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

  return (
    <div className='min-h-screen grid grid-cols-1 lg:grid-cols-2'>
      {/* Form side */}
      <div className='flex items-center px-6 sm:px-10 lg:px-16 py-10'>
        <div className='w-full max-w-md mx-auto lg:mx-0'>
          <h1 className='font-semibold text-[26px] sm:text-[30px] font-[Neulis_Alt] text-blue-800'>
            Welcome Back
          </h1>
          <p className='text-gray-600 text-lg sm:text-2xl mb-6'>Login to get back in</p>

          <form onSubmit={handleSubmit} noValidate>
            {serverError && (
              <p className='bg-red-100 text-red-600 text-sm p-2 rounded-md mb-4'>
                {serverError}
              </p>
            )}

            {/* Email */}
            <div className='mb-4'>
              <label className='block text-base sm:text-xl mb-1' htmlFor="email">Email</label>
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
            <div className='mb-6'>
              <div className='flex justify-between items-center mb-1 gap-2'>
                <label className='text-base sm:text-xl' htmlFor="password">Password</label>
                <Link
                  to='/forgot-password'
                  className='text-blue-500 hover:underline text-sm whitespace-nowrap'
                >
                  Forgot Password?
                </Link>
              </div>

              <div className='relative'>
                <input
                  placeholder='Enter password'
                  className={`${inputClass('password')} pr-16`}
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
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

            <button
              type="submit"
              disabled={loading}
              className='bg-blue-800 text-white w-full py-2.5 px-4 rounded-md hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed'
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
            <div className='mt-6 flex justify-between  items-baseline gap-2 '>
          <p className='text-gray-600 text-sm sm:text-base mt-6'>
            Don’t have an account?{' '}
            <Link to='/signup' className='text-blue-500 hover:underline'>
              Sign up here
            </Link>
          </p>
          <p className='text-blue-800 text-center hover:text-blue-600 text-[18px] hover:underline'>
            <Link to='/'><AiOutlineHome /></Link>
          </p>
          </div>
        </div>
      </div>

      {/* Image side: hidden below lg */}
      <div className='hidden lg:block relative'>
        <img
          className='absolute inset-0 w-full h-full object-cover'
          src={img}
          alt="Login illustration"
        />
      </div>
    </div>
  )
}

export default Login