import React, { useState, useEffect } from 'react'
import Image from './ui/Image'
import { useAuth } from '../contexts/AuthContext'
import AuthModal from './AuthModal'

interface HeaderProps {
  forceMenuOpen?: boolean
  onMenuOpenChange?: (isOpen: boolean) => void
}

export default function Header({ forceMenuOpen, onMenuOpenChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const { user, loading, signOut } = useAuth()

  useEffect(() => {
    if (forceMenuOpen !== undefined) {
      setIsMenuOpen(forceMenuOpen)
    }
  }, [forceMenuOpen])

  const handleMenuToggle = (newState: boolean) => {
    setIsMenuOpen(newState)
    onMenuOpenChange?.(newState)
  }

  const handleSignOut = async () => {
    await signOut()
    handleMenuToggle(false)
  }

  const handleSignIn = () => {
    setIsAuthModalOpen(true)
    handleMenuToggle(false)
  }

  const handleSuccessfulAuth = () => {
    handleMenuToggle(true) // Open hamburger menu after successful auth
  }

  return (
    <header className="w-full bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-40 safe-top">
      <button 
        onClick={() => handleMenuToggle(!isMenuOpen)}
        className="flex flex-col space-y-1 p-2"
        aria-label="Menu"
      >
        <div className="w-6 h-0.5 bg-black"></div>
        <div className="w-6 h-0.5 bg-black"></div>
        <div className="w-6 h-0.5 bg-black"></div>
      </button>

      <h1 className="text-xl font-bold text-black">Berliner PRO</h1>

      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-yellow-400">
        <Image
          src="https://picsum.photos/48/48"
          alt="Berliner Pro Logo"
          width={48}
          height={48}
          className="w-full h-full object-cover"
        />
      </div>

      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b shadow-lg z-50">
          <nav className="p-4">
            <ul className="space-y-3">
              <li><a href="#" className="block py-2 text-gray-700 hover:text-blue-600">Home</a></li>
              <li><a href="#" className="block py-2 text-gray-700 hover:text-blue-600">Lessons</a></li>
              <li><a href="#" className="block py-2 text-gray-700 hover:text-blue-600">Practice</a></li>
              <li><a href="#" className="block py-2 text-gray-700 hover:text-blue-600">Library</a></li>
              
              <hr className="my-3" />
              
              {loading ? (
                <li className="py-2 text-gray-500">Loading...</li>
              ) : user ? (
                <>
                  <li className="py-2">
                    <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-yellow-400 flex-shrink-0">
                        {user.user_metadata?.avatar ? (
                          <Image
                            src={user.user_metadata.avatar}
                            alt="User Avatar"
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600 text-sm">
                            {user.user_metadata?.nickname?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || '?'}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-gray-900 truncate">
                          {user.user_metadata?.nickname || 'User'}
                        </div>
                        <div className="text-sm text-gray-600 truncate">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </li>
                  <li>
                    <button 
                      onClick={handleSignOut}
                      className="block w-full text-left py-2 text-red-600 hover:text-red-800"
                    >
                      Sign Out
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <button 
                    onClick={handleSignIn}
                    className="block w-full text-left py-2 text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Sign In / Sign Up
                  </button>
                </li>
              )}
            </ul>
          </nav>
        </div>
      )}

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        onSuccessfulAuth={handleSuccessfulAuth}
      />
    </header>
  )
}