import React, { useState, useEffect } from 'react'
import Image from './ui/Image'

interface AvatarSelectorProps {
  selectedAvatar: string
  onAvatarSelect: (avatar: string) => void
}

export default function AvatarSelector({ selectedAvatar, onAvatarSelect }: AvatarSelectorProps) {
  const [availableAvatars, setAvailableAvatars] = useState<string[]>([])

  useEffect(() => {
    // Using placeholder images for demo
    const defaultAvatars = [
      'https://picsum.photos/100/100?random=1',
      'https://picsum.photos/100/100?random=2',
      'https://picsum.photos/100/100?random=3',
      'https://picsum.photos/100/100?random=4',
      'https://picsum.photos/100/100?random=5',
      'https://picsum.photos/100/100?random=6'
    ]
    setAvailableAvatars(defaultAvatars)
    
    if (!selectedAvatar && defaultAvatars.length > 0) {
      onAvatarSelect(defaultAvatars[0])
    }
  }, [selectedAvatar, onAvatarSelect])

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Choose Avatar *
      </label>
      <div className="grid grid-cols-3 gap-3">
        {availableAvatars.map((avatar) => (
          <button
            key={avatar}
            type="button"
            onClick={() => onAvatarSelect(avatar)}
            className={`relative w-16 h-16 rounded-full border-2 overflow-hidden transition-all ${
              selectedAvatar === avatar
                ? 'border-blue-500 ring-2 ring-blue-200'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <Image
              src={avatar}
              alt={`Avatar`}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
            {selectedAvatar === avatar && (
              <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M6.564.75l-3.59 3.612-1.538-1.55L0 4.26 2.974 7.25 8 2.193z"/>
                  </svg>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Choose your profile avatar
      </p>
    </div>
  )
}