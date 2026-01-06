import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import AvatarSelector from './AvatarSelector'
import { SignUpData } from '../types'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccessfulAuth?: () => void
}

export default function AuthModal({ isOpen, onClose, onSuccessfulAuth }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Login form state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Signup form state
  const [signUpData, setSignUpData] = useState<SignUpData>({
    email: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    firstName: '',
    lastName: '',
    avatar: '',
    attendsBerlinerSchool: false,
    schoolCode: ''
  })

  const { signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword } = useAuth()
  const { showToast } = useToast()

  // Forgot password form state
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('')

  if (!isOpen) return null

  const validateSignUp = (): boolean => {
    if (!signUpData.email || !signUpData.password || !signUpData.confirmPassword || 
        !signUpData.nickname || !signUpData.firstName || !signUpData.lastName || 
        !signUpData.avatar) {
      setMessage('All fields are required!')
      return false
    }

    if (signUpData.password !== signUpData.confirmPassword) {
      setMessage('Passwords do not match!')
      return false
    }

    if (signUpData.password.length < 6) {
      setMessage('Password must be at least 6 characters long!')
      return false
    }

    if (signUpData.attendsBerlinerSchool && !signUpData.schoolCode) {
      setMessage('Please provide your Berliner Language School code!')
      return false
    }

    return true
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { error } = await signInWithEmail(loginEmail, loginPassword)
      if (error) {
        setMessage(error.message)
      } else {
        setLoginEmail('')
        setLoginPassword('')
        showToast('Successfully signed in! Welcome back.', 'success')
        onClose()
        onSuccessfulAuth?.()
      }
    } catch (error) {
      setMessage('An unexpected error occurred')
    }
    
    setLoading(false)
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    if (!validateSignUp()) {
      setLoading(false)
      return
    }

    try {
      const { error } = await signUpWithEmail(signUpData)
      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Check your email for the confirmation link!')
        showToast('Account created successfully! Please check your email to confirm.', 'success')
        setSignUpData({
          email: '',
          password: '',
          confirmPassword: '',
          nickname: '',
          firstName: '',
          lastName: '',
          avatar: '',
          attendsBerlinerSchool: false,
          schoolCode: ''
        })
        onSuccessfulAuth?.()
      }
    } catch (error) {
      setMessage('An unexpected error occurred')
    }
    
    setLoading(false)
  }

  const updateSignUpData = (field: keyof SignUpData, value: string | boolean) => {
    setSignUpData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleGoogleSignIn = async () => {
    setLoading(true)
    try {
      const { error } = await signInWithGoogle()
      if (error) {
        setMessage(error.message)
      } else {
        showToast('Successfully signed in with Google!', 'success')
        onClose()
        onSuccessfulAuth?.()
      }
    } catch (error) {
      setMessage('An unexpected error occurred')
    }
    setLoading(false)
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { error } = await resetPassword(forgotPasswordEmail)
      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Check your email for password reset instructions!')
        setForgotPasswordEmail('')
      }
    } catch (error) {
      setMessage('An unexpected error occurred')
    }
    
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            {isForgotPassword ? 'Reset Password' : isLogin ? 'Sign In' : 'Sign Up'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          {!isForgotPassword && (
            <>
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500">or</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>
            </>
          )}

          {isForgotPassword ? (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label htmlFor="forgotPasswordEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  id="forgotPasswordEmail"
                  type="email"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email to reset password"
                />
              </div>

              {message && (
                <div className={`text-sm p-3 rounded ${
                  message.includes('Check your email') 
                    ? 'bg-green-50 text-green-700' 
                    : 'bg-red-50 text-red-700'
                }`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Reset Instructions'}
              </button>
            </form>
          ) : isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  id="loginEmail"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  Password *
                </label>
                <input
                  id="loginPassword"
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your password"
                />
              </div>

              {message && (
                <div className={`text-sm p-3 rounded ${
                  message.includes('Check your email') 
                    ? 'bg-green-50 text-green-700' 
                    : 'bg-red-50 text-red-700'
                }`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Sign In'}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(true)
                    setMessage('')
                  }}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nickname" className="block text-sm font-medium text-gray-700 mb-1">
                    Nickname *
                  </label>
                  <input
                    id="nickname"
                    type="text"
                    value={signUpData.nickname}
                    onChange={(e) => updateSignUpData('nickname', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your nickname"
                  />
                </div>

                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={signUpData.firstName}
                    onChange={(e) => updateSignUpData('firstName', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your first name"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={signUpData.lastName}
                    onChange={(e) => updateSignUpData('lastName', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your last name"
                  />
                </div>

                <div>
                  <label htmlFor="signUpEmail" className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    id="signUpEmail"
                    type="email"
                    value={signUpData.email}
                    onChange={(e) => updateSignUpData('email', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="signUpPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    Password *
                  </label>
                  <input
                    id="signUpPassword"
                    type="password"
                    value={signUpData.password}
                    onChange={(e) => updateSignUpData('password', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your password"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password *
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={signUpData.confirmPassword}
                    onChange={(e) => updateSignUpData('confirmPassword', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Confirm your password"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <AvatarSelector
                  selectedAvatar={signUpData.avatar}
                  onAvatarSelect={(avatar) => updateSignUpData('avatar', avatar)}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    id="attendsBerlinerSchool"
                    type="checkbox"
                    checked={signUpData.attendsBerlinerSchool}
                    onChange={(e) => updateSignUpData('attendsBerlinerSchool', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="attendsBerlinerSchool" className="ml-2 block text-sm text-gray-700">
                    Do you attend classes at berliner?
                  </label>
                </div>

                {signUpData.attendsBerlinerSchool && (
                  <div>
                    <label htmlFor="schoolCode" className="block text-sm font-medium text-gray-700 mb-1">
                      School Code *
                    </label>
                    <input
                      id="schoolCode"
                      type="text"
                      value={signUpData.schoolCode}
                      onChange={(e) => updateSignUpData('schoolCode', e.target.value)}
                      required={signUpData.attendsBerlinerSchool}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your school code"
                    />
                  </div>
                )}
              </div>

              {message && (
                <div className={`text-sm p-3 rounded ${
                  message.includes('Check your email') 
                    ? 'bg-green-50 text-green-700' 
                    : 'bg-red-50 text-red-700'
                }`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Sign Up'}
              </button>
            </form>
          )}

          <div className="text-center">
            {isForgotPassword ? (
              <button
                onClick={() => {
                  setIsForgotPassword(false)
                  setIsLogin(true)
                  setMessage('')
                }}
                className="text-sm text-blue-600 hover:underline"
              >
                Back to Sign In
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsLogin(!isLogin)
                  setMessage('')
                }}
                className="text-sm text-blue-600 hover:underline"
              >
                {isLogin 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Sign in"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}