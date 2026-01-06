import React, { useState } from 'react'
import { useToast } from '../contexts/ToastContext'
import AvatarSelector from './AvatarSelector'
import { ProfileData } from '../types'

interface ProfileCompletionModalProps {
  isOpen: boolean
  onComplete: (profileData: ProfileData) => void
}

export default function ProfileCompletionModal({ isOpen, onComplete }: ProfileCompletionModalProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const { showToast } = useToast()

  const [profileData, setProfileData] = useState<ProfileData>({
    nickname: '',
    firstName: '',
    lastName: '',
    avatar: '',
    attendsBerlinerSchool: false,
    schoolCode: ''
  })

  if (!isOpen) return null

  const validateProfile = (): boolean => {
    if (!profileData.nickname || !profileData.firstName || !profileData.lastName || !profileData.avatar) {
      setMessage('All fields are required!')
      return false
    }

    if (profileData.attendsBerlinerSchool && !profileData.schoolCode) {
      setMessage('Please provide your Berliner Language School code!')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    if (!validateProfile()) {
      setLoading(false)
      return
    }

    try {
      await onComplete(profileData)
      showToast('Profile completed successfully! Welcome to Berliner PRO.', 'success')
    } catch (error) {
      setMessage('An error occurred while saving your profile')
    }
    
    setLoading(false)
  }

  const updateProfileData = (field: keyof ProfileData, value: string | boolean) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Complete Your Profile</h2>
          <p className="text-gray-600">Please fill in your profile information to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-gray-700 mb-1">
                Nickname *
              </label>
              <input
                id="nickname"
                type="text"
                value={profileData.nickname}
                onChange={(e) => updateProfileData('nickname', e.target.value)}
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
                value={profileData.firstName}
                onChange={(e) => updateProfileData('firstName', e.target.value)}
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
                value={profileData.lastName}
                onChange={(e) => updateProfileData('lastName', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your last name"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <AvatarSelector
              selectedAvatar={profileData.avatar}
              onAvatarSelect={(avatar) => updateProfileData('avatar', avatar)}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <input
                id="attendsBerlinerSchool"
                type="checkbox"
                checked={profileData.attendsBerlinerSchool}
                onChange={(e) => updateProfileData('attendsBerlinerSchool', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="attendsBerlinerSchool" className="ml-2 block text-sm text-gray-700">
                Do you attend classes at berliner?
              </label>
            </div>

            {profileData.attendsBerlinerSchool && (
              <div>
                <label htmlFor="schoolCode" className="block text-sm font-medium text-gray-700 mb-1">
                  School Code *
                </label>
                <input
                  id="schoolCode"
                  type="text"
                  value={profileData.schoolCode}
                  onChange={(e) => updateProfileData('schoolCode', e.target.value)}
                  required={profileData.attendsBerlinerSchool}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your school code"
                />
              </div>
            )}
          </div>

          {message && (
            <div className="text-sm p-3 rounded bg-red-50 text-red-700">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Complete Profile'}
          </button>
        </form>
      </div>
    </div>
  )
}