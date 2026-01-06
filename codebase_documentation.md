# Codebase Structure

berlinerpro/
    index.tsx
    App.tsx
    index.html
    .env.local
    metadata.json
    README.md
    types.ts
    .gitignore
    package.json
    tsconfig.json
    vite.config.ts
    contexts/
        ToastContext.tsx
        AuthContext.tsx
    components/
        TopicStationCard.tsx
        AuthModal.tsx
        LernenMode.tsx
        TopicSection.tsx
        InfoTab.tsx
        BottomTabNavigation.tsx
        FlippableCard.tsx
        ProfileCompletionModal.tsx
        Icons.tsx
        Header.tsx
        CircularLernPaket.tsx
        IchTab.tsx
        Toast.tsx
        HomeTab.tsx
        WordList.tsx
        AvatarSelector.tsx
        ui/
            Image.tsx
    lib/
        learningSituations.ts
        data.ts
        supabase.ts
    pages/
        Home.tsx
        ResetPassword.tsx
        AuthCallback.tsx

==================================================

# File Contents

## File: index.tsx
```
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## File: App.tsx
```
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import Home from './pages/Home';
import ResetPassword from './pages/ResetPassword';
import AuthCallback from './pages/AuthCallback';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth/reset-password" element={<ResetPassword />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}
```

## File: index.html
```
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
    <title>Berliner PRO</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              primary: {
                50: '#f0f9ff',
                100: '#e0f2fe',
                500: '#0ea5e9',
                600: '#0284c7',
                700: '#0369a1',
              },
              secondary: {
                50: '#f8fafc',
                100: '#f1f5f9',
                500: '#64748b',
                600: '#475569',
                700: '#334155',
              }
            },
            fontFamily: {
              sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            spacing: {
              '18': '4.5rem',
              'safe': 'env(safe-area-inset-bottom)',
              'safe-top': 'env(safe-area-inset-top)',
              'safe-left': 'env(safe-area-inset-left)',
              'safe-right': 'env(safe-area-inset-right)',
            },
            screens: {
              'xs': '475px',
              'sm': '640px',
              'md': '768px',
              'lg': '1024px',
            },
            maxWidth: {
              'mobile': '428px',
              'card': '320px',
            },
            aspectRatio: {
              '4/5': '4 / 5',
              'card': '4 / 5',
            },
            minHeight: {
              'card': '400px',
              'screen-safe': 'calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
            }
          },
        },
      }
    </script>
    <style>
      /* Custom utility for 3D flip effect */
      .transform-style-preserve-3d {
        transform-style: preserve-3d;
      }
      .backface-hidden {
        backface-visibility: hidden;
      }
      .rotate-y-180 {
        transform: rotateY(180deg);
      }
      /* Hide scrollbar for clean UI */
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      /* Safe area padding utilities */
      .pb-safe {
        padding-bottom: env(safe-area-inset-bottom);
      }
      .pt-safe {
        padding-top: env(safe-area-inset-top);
      }
    </style>
  <script type="importmap">
{
  "imports": {
    "@supabase/supabase-js": "https://aistudiocdn.com/@supabase/supabase-js@^2.86.2",
    "react-dom/": "https://aistudiocdn.com/react-dom@^19.2.1/",
    "react-router-dom": "https://aistudiocdn.com/react-router-dom@^7.10.1",
    "react/": "https://aistudiocdn.com/react@^19.2.1/",
    "react": "https://aistudiocdn.com/react@^19.2.1"
  }
}
</script>
<link rel="stylesheet" href="/index.css">
</head>
  <body class="bg-white text-gray-900 antialiased overflow-x-hidden">
    <div id="root"></div>
  <script type="module" src="/index.tsx"></script>
</body>
</html>
```

## File: .env.local
```
GEMINI_API_KEY=PLACEHOLDER_API_KEY

```

## File: metadata.json
```
{
  "name": "BerlinerPro",
  "description": "Learn German vocabulary with interactive lessons, focusing on the Berliner experience.",
  "requestFramePermissions": []
}
```

## File: README.md
```
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1_ayo_GYpvVs4hoRyL_MawfMpNoOjCDCl

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

```

## File: types.ts
```
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface WordCard {
  id: string;
  german: string;
  russian: string;
  uzbek: string;
  examples: {
    german: string;
    russian: string;
    uzbek: string;
  }[];
  level: Level;
  category: string;
  multipleChoiceOptions?: {
    uzbek: string[];
    russian: string[];
  };
}

export interface LernPaket {
  id: string;
  title: string;
  description: string;
  lektionAngabe?: string;
  level: Level;
  words: WordCard[];
  progress?: number;
  lastScore?: number;
  lastMode?: string;
  wordsPracticed?: number;
}

export interface TopicStation {
  id: string;
  title: string;
  description: string;
  icon: string;
  lernPakete: LernPaket[];
}

export interface LevelData {
  level: Level;
  title: string;
  description: string;
  color: string;
  topicStations: TopicStation[];
  lernPakete: LernPaket[];
}

export type TabName = 'info' | 'home' | 'ich';

export interface SignUpData {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
  firstName: string;
  lastName: string;
  avatar: string;
  attendsBerlinerSchool: boolean;
  schoolCode?: string;
}

export interface ProfileData {
  nickname: string;
  firstName: string;
  lastName: string;
  avatar: string;
  attendsBerlinerSchool: boolean;
  schoolCode?: string;
}
```

## File: .gitignore
```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

```

## File: package.json
```
{
  "name": "berlinerpro",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.86.2",
    "react-dom": "^19.2.1",
    "react-router-dom": "^7.10.1",
    "react": "^19.2.1"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "~5.8.2",
    "vite": "^6.2.0"
  }
}

```

## File: tsconfig.json
```
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "types": [
      "node"
    ],
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  }
}
```

## File: vite.config.ts
```
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});

```

## File: contexts/ToastContext.tsx
```
import React, { createContext, useContext, useState, ReactNode } from 'react'
import Toast from '../components/Toast'

interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastProviderProps {
  children?: ReactNode
}

interface ToastState {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
  isVisible: boolean
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastState[]>([])

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type, isVisible: true }])
  }

  const closeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          isVisible={toast.isVisible}
          onClose={() => closeToast(toast.id)}
        />
      ))}
    </ToastContext.Provider>
  )
}
```

## File: contexts/AuthContext.tsx
```
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, Session, AuthError, OAuthResponse } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { SignUpData, ProfileData } from '../types'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  needsProfileCompletion: boolean
  signInWithEmail: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUpWithEmail: (signUpData: SignUpData) => Promise<{ error: AuthError | null }>
  signInWithGoogle: () => Promise<OAuthResponse>
  completeProfile: (profileData: ProfileData) => Promise<{ error: Error | null }>
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>
  updatePassword: (password: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<{ error: AuthError | null }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children?: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState(false)

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      setUser(session?.user ?? null)
      
      if (session?.user) {
        const missingFields = !session.user.user_metadata?.nickname || 
                             !session.user.user_metadata?.first_name || 
                             !session.user.user_metadata?.last_name || 
                             !session.user.user_metadata?.avatar
        setNeedsProfileCompletion(missingFields)
      } else {
        setNeedsProfileCompletion(false)
      }
      
      setLoading(false)
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          const missingFields = !session.user.user_metadata?.nickname || 
                               !session.user.user_metadata?.first_name || 
                               !session.user.user_metadata?.last_name || 
                               !session.user.user_metadata?.avatar
          setNeedsProfileCompletion(missingFields)
        } else {
          setNeedsProfileCompletion(false)
        }
        
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signInWithEmail = async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({ email, password })
  }

  const signUpWithEmail = async (signUpData: SignUpData) => {
    const { email, password, nickname, firstName, lastName, avatar, attendsBerlinerSchool, schoolCode } = signUpData
    
    return await supabase.auth.signUp({ 
      email, 
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/#/auth/callback`,
        data: {
          nickname,
          first_name: firstName,
          last_name: lastName,
          avatar,
          attends_berliner_school: attendsBerlinerSchool,
          school_code: schoolCode || null,
          berliner_status: attendsBerlinerSchool ? 'student' : 'public'
        }
      }
    })
  }

  const signInWithGoogle = async () => {
    return await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/#/auth/callback`
      }
    })
  }

  const completeProfile = async (profileData: ProfileData) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          nickname: profileData.nickname,
          first_name: profileData.firstName,
          last_name: profileData.lastName,
          avatar: profileData.avatar,
          attends_berliner_school: profileData.attendsBerlinerSchool,
          school_code: profileData.schoolCode || null,
          berliner_status: profileData.attendsBerlinerSchool ? 'student' : 'public'
        }
      })

      if (error) {
        return { error: new Error(error.message) }
      }

      setNeedsProfileCompletion(false)
      return { error: null }
    } catch (error) {
      return { error: error as Error }
    }
  }

  const resetPassword = async (email: string) => {
    return await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/#/auth/reset-password`
    })
  }

  const updatePassword = async (password: string) => {
    return await supabase.auth.updateUser({ password })
  }

  const signOut = async () => {
    return await supabase.auth.signOut()
  }

  const value: AuthContextType = {
    user,
    session,
    loading,
    needsProfileCompletion,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    completeProfile,
    resetPassword,
    updatePassword,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
```

## File: components/TopicStationCard.tsx
```
import React from 'react';
import { TopicStation, LernPaket } from '../types';
import CircularLernPaket from './CircularLernPaket';

interface TopicStationCardProps {
  station: TopicStation;
  levelColor: string;
  isFirstStation: boolean;
  onLernPaketClick: (lernpaket: LernPaket) => void;
}

const gradientMap: Record<string, string> = {
  'bg-green-500': 'from-green-400 to-green-600',
  'bg-blue-500': 'from-blue-400 to-blue-600',
  'bg-yellow-500': 'from-yellow-400 to-yellow-600',
  'bg-orange-500': 'from-orange-400 to-orange-600',
  'bg-red-500': 'from-red-400 to-red-600',
};

export default function TopicStationCard({ 
  station, 
  levelColor, 
  isFirstStation, 
  onLernPaketClick 
}: TopicStationCardProps) {
  const gradient = gradientMap[levelColor] || 'from-gray-400 to-gray-600';
  const totalWords = station.lernPakete.reduce((sum, paket) => sum + paket.words.length, 0);
  const completedPackages = station.lernPakete.filter(paket => (paket.progress || 0) === 100).length;
  
  return (
    <div className="relative">
      {/* Main Package Station */}
      <div className="text-center mb-8">
        <div className={`
          inline-flex items-center justify-center w-24 h-24 rounded-3xl 
          bg-gradient-to-br ${gradient} shadow-xl mb-6 border-6 border-white
          relative z-10
        `}>
          <span className="text-4xl">{station.icon}</span>
          
          {/* Station completion ring */}
          {completedPackages === station.lernPakete.length && station.lernPakete.length > 0 && (
            <div className="absolute inset-0 rounded-3xl ring-4 ring-yellow-300 ring-opacity-60 animate-pulse"></div>
          )}
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {station.title}
        </h2>
        
        <p className="text-sm text-gray-600 max-w-xs mx-auto mb-3">
          {station.description}
        </p>
        
        <div className="inline-flex items-center space-x-3 text-xs text-gray-500">
          <span>{station.lernPakete.length} Pakete</span>
          <span>•</span>
          <span>{totalWords} Wörter</span>
          {completedPackages > 0 && (
            <>
              <span>•</span>
              <span className="text-green-600 font-medium">
                {completedPackages} abgeschlossen
              </span>
            </>
          )}
        </div>
      </div>

      {/* Lernpaket Circles arranged in path */}
      <div className="relative space-y-8">
        {station.lernPakete.map((lernpaket, index) => (
          <div key={lernpaket.id} className="relative">
            <CircularLernPaket
              lernpaket={lernpaket}
              index={index}
              isFirstInSection={isFirstStation && index === 0}
              gradient={gradient}
              onClick={() => onLernPaketClick(lernpaket)}
            />
            
            {/* Connection line to next package */}
            {index < station.lernPakete.length - 1 && (
              <div className="absolute left-1/2 top-16 w-1 h-8 bg-gray-300 rounded-full transform -translate-x-1/2 opacity-50"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

## File: components/AuthModal.tsx
```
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
```

## File: components/LernenMode.tsx
```

import React, { useState, useEffect } from 'react';
import { LernPaket, WordCard } from '../types';
import { ChevronLeft, Clock, Zap, VolumeUp } from './Icons';

interface LernenModeProps {
  lernpaket: LernPaket;
  onBackClick: () => void;
  onComplete?: (stats: { score: number; wordsPracticed: number; mode: string }) => void;
}

interface QuizOption {
  label: string;
  text: string;
  isCorrect: boolean;
}

// Fisher-Yates shuffle algorithm for unbiased randomization
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function LernenMode({ lernpaket, onBackClick, onComplete }: LernenModeProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [points, setPoints] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [quizOptions, setQuizOptions] = useState<QuizOption[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [showUzbek, setShowUzbek] = useState(true);

  const currentWord = lernpaket.words[currentWordIndex];
  const progress = ((currentWordIndex + 1) / lernpaket.words.length) * 100;

  // Timer
  useEffect(() => {
    if (isCompleted) return; 

    const interval = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isCompleted]);

  // Generate quiz options whenever word changes
  useEffect(() => {
    generateQuizOptions(currentWord);
  }, [currentWordIndex]);

  const generateQuizOptions = (word: WordCard) => {
    const options: QuizOption[] = [];

    let allOptionTexts: string[] = [];

    if (word.multipleChoiceOptions && word.multipleChoiceOptions.uzbek && word.multipleChoiceOptions.uzbek.length >= 3) {
      // 1. Randomly select 3 wrong answers from the available options using Fisher-Yates shuffle
      const wrongOptions = shuffleArray([...word.multipleChoiceOptions.uzbek]).slice(0, 3);
      
      // 2. Combine with correct answer
      allOptionTexts = [word.uzbek, ...wrongOptions];
    } else {
      // Fallback if no specific options are provided in data
      const otherWords = lernpaket.words
        .filter(w => w.id !== word.id)
        .map(w => w.uzbek);
        
      // Shuffle other words to pick random distractors
      const randomDistractors = shuffleArray(otherWords).slice(0, 3);

      while (randomDistractors.length < 3) {
        randomDistractors.push('Option ' + (randomDistractors.length + 1));
      }

      allOptionTexts = [word.uzbek, ...randomDistractors];
    }

    // 3. Randomly shuffle the positions of the final options using Fisher-Yates shuffle
    const shuffledOptions = shuffleArray(allOptionTexts);

    shuffledOptions.forEach((text, index) => {
      options.push({
        label: String.fromCharCode(65 + index), // A, B, C, D
        text: text,
        isCorrect: text === word.uzbek
      });
    });

    setQuizOptions(options);
  };

  const handleAnswerSelect = (option: QuizOption) => {
    if (showFeedback) return;

    setSelectedAnswer(option.label);
    setIsCorrect(option.isCorrect);
    setShowFeedback(true);

    if (option.isCorrect) {
      setPoints(prev => prev + 10);
    }
  };

  const handleNext = () => {
    if (!selectedAnswer || !showFeedback) return;

    if (currentWordIndex < lernpaket.words.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setShowUzbek(true); 
    } else {
      setIsCompleted(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRestart = () => {
    setCurrentWordIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setPoints(0);
    setTimeElapsed(0);
    setIsCompleted(false);
    setShowUzbek(true);
  };

  const playAudio = (text: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      window.speechSynthesis.speak(utterance);
    }
  };

  if (isCompleted) {
    const accuracy = Math.round((points / 10 / lernpaket.words.length) * 100);

    return (
      <div className="fixed inset-0 z-[100] bg-gradient-to-br from-green-50 to-blue-50 flex flex-col pt-safe">
        <div className="flex-1 overflow-y-auto p-4 pb-24 flex flex-col items-center justify-center">
          <div className="w-full max-w-sm space-y-6">

            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white shadow-lg">
                <div className="text-center">
                  <div className="text-5xl font-bold">{accuracy}</div>
                  <div className="text-sm">%</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Richtige Antworten</p>
                    <p className="text-xl font-bold text-gray-900">{Math.round(points / 10)}/{lernpaket.words.length}</p>
                  </div>
                  <span className="text-3xl">✓</span>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Zeit</p>
                    <p className="text-xl font-bold text-gray-900">{formatTime(timeElapsed)}</p>
                  </div>
                  <span className="text-3xl">🕐</span>
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <button
                onClick={handleRestart}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors active:scale-95"
              >
                Nochmal versuchen
              </button>
              <button
                onClick={() => {
                  if (onComplete) {
                    onComplete({
                      score: accuracy,
                      wordsPracticed: lernpaket.words.length,
                      mode: 'Multiple Choice'
                    });
                  }
                  onBackClick();
                }}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition-colors active:scale-95"
              >
                Zurück zur Übersicht
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex flex-col">
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200 z-10 pt-safe">
        <div className="max-w-mobile mx-auto">
          <div className="flex items-center gap-3 p-4 pb-2">
            <button
              onClick={onBackClick}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-gray-900">
                Prüfung: {lernpaket.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center justify-between px-4 pb-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 bg-blue-100 px-3 py-1.5 rounded-full">
                <Clock size={14} className="text-blue-600" />
                <span className="text-sm font-bold text-blue-700">{formatTime(timeElapsed)}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-purple-100 px-3 py-1.5 rounded-full">
              <Zap size={14} className="text-purple-600" />
              <span className="text-sm font-bold text-purple-700">
                {currentWordIndex + 1}/{lernpaket.words.length}
              </span>
            </div>
          </div>

          <div className="w-full h-1.5 bg-gray-200">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-6">
        <div className="w-full max-w-md mx-auto space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
            <div className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-3">
              Übersetze ins Usbekisch
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
              {currentWord.german}
              <button 
                onClick={(e) => playAudio(currentWord.german, e)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-purple-600 transition-colors"
                aria-label="Aussprache anhören"
              >
                <VolumeUp size={20} />
              </button>
            </h3>
            {currentWord.examples && currentWord.examples.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-2">
                <p className="text-xs text-gray-600 italic">
                  "{currentWord.examples[0].german}"
                </p>
                <button 
                  onClick={(e) => playAudio(currentWord.examples[0].german, e)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                  aria-label="Beispiel anhören"
                >
                  <VolumeUp size={14} />
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            {quizOptions
              .filter((option) => {
                if (!showFeedback) return true;
                return option.label === selectedAnswer || option.isCorrect;
              })
              .map((option) => {
                const baseClass = "w-full p-3 rounded-xl flex items-center gap-3 transition-all duration-200 text-left";

                let className = baseClass;
                if (!showFeedback) {
                  className = `${baseClass} bg-white border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 active:scale-98`;
                } else {
                  if (selectedAnswer === option.label) {
                    if (option.isCorrect) {
                      className = `${baseClass} bg-green-500 border-2 border-green-600 text-white scale-105 shadow-lg`;
                    } else {
                      className = `${baseClass} bg-red-500 border-2 border-red-600 text-white`;
                    }
                  } else if (option.isCorrect && showFeedback) {
                    className = `${baseClass} bg-green-100 border-2 border-green-500 scale-105`;
                  } else {
                    className = `${baseClass} bg-gray-100 border-2 border-gray-300 opacity-60`;
                  }
                }

                return (
                  <button
                    key={option.label}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={showFeedback}
                    className={className}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${!showFeedback
                        ? 'bg-gray-100 text-gray-700'
                        : selectedAnswer === option.label
                          ? option.isCorrect
                            ? 'bg-white/30 text-white'
                            : 'bg-white/30 text-white'
                          : option.isCorrect && showFeedback
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-500'
                      }`}>
                      {option.label}
                    </div>
                    <span className="text-lg font-medium">{option.text}</span>
                    {showFeedback && option.isCorrect && (
                      <span className="ml-auto text-green-500">✓</span>
                    )}
                    {showFeedback && !option.isCorrect && selectedAnswer === option.label && (
                      <span className="ml-auto text-red-500">✗</span>
                    )}
                  </button>
                );
              })}
          </div>

          {showFeedback && (
            <div className={`mt-6 p-5 rounded-xl ${isCorrect
                ? 'bg-green-100 border-2 border-green-300'
                : 'bg-red-100 border-2 border-red-300'
              }`}>
              <div className={`text-center ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                {isCorrect
                  ? 'Richtig! Gut gemacht!'
                  : `Falsch. Die richtige Antwort ist: ${quizOptions.find(o => o.isCorrect)?.text}`
                }
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 bg-white border-t border-gray-200 pb-safe">
        <div className="flex justify-center max-w-mobile mx-auto">
          <button
            onClick={handleNext}
            disabled={!selectedAnswer || !showFeedback}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${!selectedAnswer || !showFeedback
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg transform hover:scale-105'
              }`}
          >
            {!showFeedback ? 'Wähle eine Antwort' : (currentWordIndex < lernpaket.words.length - 1 ? 'Weiter' : 'Fertig')}
          </button>
        </div>
      </div>
    </div>
  );
}

```

## File: components/TopicSection.tsx
```
import React from 'react';
import { LevelData, LernPaket } from '../types';
import CircularLernPaket from './CircularLernPaket';

interface TopicSectionProps {
  levelData: LevelData;
  isFirstSection: boolean;
  onLernPaketClick: (lernpaket: LernPaket) => void;
}

const levelGradients: Record<string, string> = {
  A1: 'from-green-400 to-green-600',
  A2: 'from-blue-400 to-blue-600', 
  B1: 'from-yellow-400 to-yellow-600',
  B2: 'from-orange-400 to-orange-600',
  C1: 'from-red-400 to-red-600',
};

const levelEmojis: Record<string, string> = {
  A1: '🌱',
  A2: '🌿', 
  B1: '🌳',
  B2: '🏔️',
  C1: '⭐',
};

export default function TopicSection({ 
  levelData, 
  isFirstSection,
  onLernPaketClick 
}: TopicSectionProps) {
  const gradient = levelGradients[levelData.level];
  const emoji = levelEmojis[levelData.level];
  
  return (
    <div className="relative">
      {/* Topic Header */}
      <div className="text-center mb-8">
        <div className={`
          inline-flex items-center justify-center w-16 h-16 rounded-2xl 
          bg-gradient-to-br ${gradient} shadow-lg mb-4 border-4 border-white
        `}>
          <span className="text-2xl">{emoji}</span>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {levelData.level} - {levelData.title}
        </h2>
        
        <p className="text-sm text-gray-600 max-w-xs mx-auto mb-2">
          {levelData.description}
        </p>
        
        <div className="inline-flex items-center space-x-2 text-xs text-gray-500">
          <span>{levelData.lernPakete.length} Lernpakete</span>
          <span>•</span>
          <span>
            {levelData.lernPakete.reduce((sum, paket) => sum + paket.words.length, 0)} Wörter
          </span>
        </div>
      </div>

      {/* Lernpakete Circles */}
      <div className="relative space-y-6">
        {levelData.lernPakete.map((lernpaket, index) => (
          <CircularLernPaket
            key={lernpaket.id}
            lernpaket={lernpaket}
            index={index}
            isFirstInSection={index === 0}
            gradient={gradient}
            onClick={() => onLernPaketClick(lernpaket)}
          />
        ))}
      </div>
    </div>
  );
}
```

## File: components/InfoTab.tsx
```
import React from 'react';

export default function InfoTab() {
  return (
    <div className="p-4 max-w-mobile mx-auto pb-safe">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">ℹ️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Info
        </h2>
        <p className="text-gray-600">
          Berliner PRO helps you master German vocabulary with a focus on local culture.
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">About</h3>
          <p className="text-gray-700">
            This app is designed to make learning German engaging and effective through interactive exercises and quizzes.
          </p>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">Features</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Vocabulary cards with 3D flip effect</li>
            <li>Multiple choice quizzes</li>
            <li>Progress tracking</li>
            <li>Level-based learning (A1-C1)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
```

## File: components/BottomTabNavigation.tsx
```
import React from 'react';
import { TabName } from '../types';

interface Tab {
  id: TabName;
  name: string;
  icon: string;
}

const tabs: Tab[] = [
  { id: 'info', name: 'Info', icon: 'ℹ️' },
  { id: 'home', name: 'Home', icon: '🏠' },
  { id: 'ich', name: 'Ich', icon: '👤' },
];

interface BottomTabNavigationProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

export default function BottomTabNavigation({ 
  activeTab, 
  onTabChange 
}: BottomTabNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
      <div className="flex max-w-mobile mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex-1 flex flex-col items-center justify-center py-3 px-2 min-h-[64px] min-w-0
              transition-all duration-200 ease-in-out active:scale-95 touch-manipulation
              ${
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-400 hover:text-gray-600 active:bg-gray-50'
              }
            `}
          >
            <span className="text-xl sm:text-2xl mb-1 select-none">{tab.icon}</span>
            <span className="text-xs font-medium truncate select-none">{tab.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
```

## File: components/FlippableCard.tsx
```
import React, { useState, useRef } from 'react';
import { WordCard } from '../types';

interface FlippableCardProps {
  word: WordCard;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export default function FlippableCard({ word, onSwipeLeft, onSwipeRight }: FlippableCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentXPos = e.touches[0].clientX;
    setCurrentX(currentXPos - startX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    
    const threshold = 100;
    
    if (Math.abs(currentX) > threshold) {
      if (currentX > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    }
    
    setCurrentX(0);
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setStartX(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const currentXPos = e.clientX;
    setCurrentX(currentXPos - startX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    const threshold = 100;
    
    if (Math.abs(currentX) > threshold) {
      if (currentX > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    }
    
    setCurrentX(0);
    setIsDragging(false);
  };

  const handleCardClick = () => {
    if (!isDragging && Math.abs(currentX) < 10) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div className="w-full flex justify-center items-center px-4 py-8">
      <div
        ref={cardRef}
        className="relative w-full max-w-sm h-96 cursor-pointer transform transition-all duration-300 mx-auto"
        style={{
          transform: `translateX(${currentX}px) ${isDragging ? 'scale(1.05)' : ''}`,
          opacity: isDragging ? 0.9 : 1,
        }}
        onClick={handleCardClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Card container with flip animation */}
        <div
          className={`relative w-full h-full transform-style-preserve-3d transition-transform duration-600 ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front side - German word */}
          <div
            className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl"
          >
            <div className="flex flex-col items-center justify-center h-full text-white p-4">
              <div className="text-center">
                <h2 className="text-xl font-bold mb-2">{word.german}</h2>
                <div className="w-12 h-0.5 bg-white/30 mx-auto mb-2 rounded-full"></div>
                <p className="text-blue-100 text-sm mb-3">Deutsch</p>
                <div className="text-xs text-white/70 bg-white/20 px-2 py-0.5 rounded-full inline-block">
                  {word.category}
                </div>
              </div>
              <div className="absolute bottom-2 text-white/60 text-xs">
                Tippen zum Umdrehen
              </div>
            </div>
          </div>

          {/* Back side - Translations and examples */}
          <div
            className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 shadow-2xl"
            style={{ 
              transform: 'rotateY(180deg)' 
            }}
          >
            <div className="flex flex-col h-full text-white p-3">
              <div className="flex-1">
                <h3 className="text-sm font-bold mb-3 text-center">{word.german}</h3>
                
                {/* Translations */}
                <div className="space-y-2 mb-3">
                  <div className="bg-white/20 rounded-lg p-2">
                    <div className="text-green-100 text-xs mb-0.5">O'zbek</div>
                    <div className="text-sm font-semibold">{word.uzbek}</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-2">
                    <div className="text-green-100 text-xs mb-0.5">Русский</div>
                    <div className="text-sm font-semibold">{word.russian}</div>
                  </div>
                </div>

                {/* Examples */}
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="text-green-100 text-xs mb-2">Beispiele</div>
                  <div className="space-y-2">
                    {word.examples.slice(0, 1).map((example, index) => (
                      <div key={index} className="space-y-0.5">
                        <div className="text-xs leading-tight font-medium">
                          🇩🇪 {example.german}
                        </div>
                          <>
                            <div className="text-xs leading-tight text-green-100">
                              🇺🇿 {example.uzbek}
                            </div>
                            <div className="text-xs leading-tight text-green-100">
                              🇷🇺 {example.russian}
                            </div>
                          </>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="text-white/60 text-xs text-center mt-2">
                Tippen zum Zurückdrehen
              </div>
            </div>
          </div>
        </div>

        {/* Swipe indicators */}
        {isDragging && (
          <>
            <div
              className={`absolute top-1/2 left-4 transform -translate-y-1/2 transition-opacity duration-200 ${
                currentX > 50 ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <div className="bg-green-500 text-white px-3 py-2 rounded-lg text-sm font-semibold">
                Verstanden!
              </div>
            </div>
            <div
              className={`absolute top-1/2 right-4 transform -translate-y-1/2 transition-opacity duration-200 ${
                currentX < -50 ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <div className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm font-semibold">
                Nochmal
              </div>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
```

## File: components/ProfileCompletionModal.tsx
```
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
```

## File: components/Icons.tsx
```
import React from 'react';

export const ChevronLeft = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

export const ChevronRight = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export const Trophy = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

export const Clock = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const Zap = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export const VolumeUp = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);
```

## File: components/Header.tsx
```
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
```

## File: components/CircularLernPaket.tsx
```
import React from 'react';
import { LernPaket } from '../types';

interface CircularLernPaketProps {
  lernpaket: LernPaket;
  index: number;
  isFirstInSection: boolean;
  gradient: string;
  onClick: () => void;
}

const positions = [
  'left-1/2 -translate-x-1/2', // center
  'left-1/4 -translate-x-1/2', // left 
  'right-1/4 translate-x-1/2', // right
  'left-1/2 -translate-x-1/2', // center again
  'left-1/3 -translate-x-1/2', // slightly left
];

const lernpaketIcons = [
  '📚', '✏️', '🎯', '🔤', '💭', '🌟', '🎨', '🔍', '💡', '🎪'
];

const CircularLernPaket: React.FC<CircularLernPaketProps> = ({
  lernpaket,
  index,
  isFirstInSection,
  gradient,
  onClick
}) => {
  const progress = lernpaket.progress || 0;
  const position = positions[index % positions.length];
  const icon = lernpaketIcons[index % lernpaketIcons.length];

  // Progress circle calculation
  const circumference = 2 * Math.PI * 28; // radius = 28
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`relative ${position} z-10`}>
      {/* Progress Ring */}
      {progress > 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="3"
              fill="transparent"
              className="text-green-400 progress-ring"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* Main Circle Button */}
      <button
        onClick={onClick}
        className={`
          relative w-16 h-16 rounded-full bg-gradient-to-br ${gradient}
          shadow-lg border-4 border-white transform transition-all duration-200
          lesson-circle touch-manipulation float-animation
          flex items-center justify-center
          ${progress === 100 ? 'ring-4 ring-yellow-300 ring-opacity-60' : ''}
        `}
      >
        <span className="text-2xl select-none">
          {icon}
        </span>
      </button>

      {/* Start indicator for first lesson */}
      {isFirstInSection && progress === 0 && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="bg-white rounded-lg px-3 py-1 shadow-md border border-gray-200">
            <span className="text-xs font-semibold text-orange-600">START</span>
          </div>
          {/* Speech bubble tail */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
            <div className="w-2 h-2 bg-white transform rotate-45 border-l border-t border-gray-200"></div>
          </div>
        </div>
      )}

      {/* Lesson Title Tooltip on Hover/Touch - simplified for mobile */}
      <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 opacity-0 hover:opacity-100 focus:opacity-100 active:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
        <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap max-w-xs text-center shadow-lg">
          <div className="font-semibold">{lernpaket.title}</div>
          <div className="text-gray-300">{lernpaket.words.length} Wörter</div>
          {progress > 0 && (
            <div className="text-green-300">{Math.round(progress)}% abgeschlossen</div>
          )}
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
          <div className="w-2 h-2 bg-gray-900 transform rotate-45"></div>
        </div>
      </div>
    </div>
  );
}

export default CircularLernPaket;
```

## File: components/IchTab.tsx
```
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { levelsData } from '../lib/data';
import Image from './ui/Image';

export default function IchTab() {
  const { user } = useAuth();
  const selectedLevelIndex = 2; // Default to B1 for demo
  const currentLevel = levelsData[selectedLevelIndex];

  // Mock data
  const userStats = {
    totalWordsLearned: 142,
    currentStreak: 12,
    averageScore: 4.2,
    wordsThisWeek: 28,
    quizzesCompleted: 15,
    averageAccuracy: 87,
    learningMinutes: 342,
    currentLevelProgress: 68,
    currentLevelWordsLearned: 51,
    currentLevelTotalWords: 75,
  };

  const weeklyActivity = [
    { day: 'Mo', active: true, minutes: 45 },
    { day: 'Di', active: true, minutes: 32 },
    { day: 'Mi', active: true, minutes: 60 },
    { day: 'Do', active: true, minutes: 28 },
    { day: 'Fr', active: true, minutes: 50 },
    { day: 'Sa', active: false, minutes: 0 },
    { day: 'So', active: false, minutes: 0 },
  ];

  const achievements = [
    { id: 1, name: 'Quiz Champion', icon: '🏆', unlocked: true, color: 'bg-yellow-50 border-yellow-200' },
    { id: 2, name: '7-Tage Streak', icon: '🔥', unlocked: true, color: 'bg-blue-50 border-blue-200' },
    { id: 3, name: '100 Wörter', icon: '📚', unlocked: true, color: 'bg-purple-50 border-purple-200' },
    { id: 4, name: 'B1 Meister', icon: '🌟', unlocked: true, color: 'bg-green-50 border-green-200' },
    { id: 5, name: 'Ziel erreicht', icon: '🎯', unlocked: false, color: 'bg-gray-100 border-gray-300' },
    { id: 6, name: 'C1 Experte', icon: '👑', unlocked: false, color: 'bg-gray-100 border-gray-300' },
  ];

  return (
    <div className="bg-gradient-to-b from-purple-50 to-blue-50 min-h-full pb-safe">
      <div className="bg-white border-b border-gray-200 p-6 text-center">
        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-purple-400 bg-purple-100 flex items-center justify-center mx-auto mb-4">
          {user?.user_metadata?.avatar ? (
            <Image
              src={user.user_metadata.avatar}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-4xl">👤</span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {user?.user_metadata?.nickname || 'Benutzer'}
        </h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-blue-600">{userStats.totalWordsLearned}</div>
            <p className="text-xs text-gray-600 mt-2">Wörter gelernt</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-green-600">{userStats.currentStreak}</div>
            <p className="text-xs text-gray-600 mt-2">Tage Streak</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-purple-600">{userStats.averageScore.toFixed(1)}</div>
            <p className="text-xs text-gray-600 mt-2">Durch. Score</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>🎯</span> Aktuelles Niveau
          </h3>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${currentLevel.color} flex items-center justify-center text-lg font-bold text-white`}>
                {currentLevel.level}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{currentLevel.title}</p>
                <p className="text-xs text-gray-600">{currentLevel.description}</p>
              </div>
            </div>
            <span className="text-2xl font-bold text-gray-900">{userStats.currentLevelProgress}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${currentLevel.color} rounded-full transition-all duration-500`}
              style={{ width: `${userStats.currentLevelProgress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 mt-3">
            {userStats.currentLevelWordsLearned} von {userStats.currentLevelTotalWords} Wörter gelernt
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>🏆</span> Errungenschaften
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex flex-col items-center p-3 rounded-xl border ${achievement.color} ${!achievement.unlocked ? 'opacity-50' : ''}`}
              >
                <span className={`text-2xl mb-2 ${!achievement.unlocked ? 'opacity-50' : ''}`}>
                  {achievement.icon}
                </span>
                <p className="text-xs font-medium text-gray-900 text-center">
                  {achievement.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>📈</span> Lernaktivität
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Wörter diese Woche</span>
              <span className="text-sm font-bold text-blue-600">{userStats.wordsThisWeek}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Quiz abgeschlossen</span>
              <span className="text-sm font-bold text-green-600">{userStats.quizzesCompleted}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Durchschnittliche Genauigkeit</span>
              <span className="text-sm font-bold text-purple-600">{userStats.averageAccuracy}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Lernminuten</span>
              <span className="text-sm font-bold text-orange-600">{userStats.learningMinutes} min</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 mb-4">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>📅</span> Diese Woche
          </h3>
          <div className="grid grid-cols-7 gap-2">
            {weeklyActivity.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <p className="text-xs text-gray-600 mb-2">{item.day}</p>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${item.active
                      ? 'bg-gradient-to-br from-green-400 to-green-500 text-white'
                      : 'bg-gray-100 text-gray-400'
                    }`}
                >
                  {item.active ? item.minutes : '-'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

## File: components/Toast.tsx
```
import React, { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error' | 'info'
  isVisible: boolean
  onClose: () => void
  duration?: number
}

const Toast: React.FC<ToastProps> = ({ message, type, isVisible, onClose, duration = 3000 }) => {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true)
      const timer = setTimeout(() => {
        setIsAnimating(false)
        setTimeout(onClose, 300) 
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  if (!isVisible && !isAnimating) return null

  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 text-green-800 border-green-200'
      case 'error':
        return 'bg-red-50 text-red-800 border-red-200'
      case 'info':
        return 'bg-blue-50 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-50 text-gray-800 border-gray-200'
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return (
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        )
      case 'error':
        return (
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )
      case 'info':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="fixed top-20 right-4 z-50 max-w-sm w-full">
      <div
        className={`
          ${getTypeStyles()}
          ${isAnimating ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}
          transform transition-all duration-300 ease-in-out
          rounded-lg border p-4 shadow-lg
        `}
      >
        <div className="flex items-start">
          <div className="flex-shrink-0">
            {getIcon()}
          </div>
          <div className="ml-3 w-0 flex-1">
            <p className="text-sm font-medium">
              {message}
            </p>
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button
              className="inline-flex text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition ease-in-out duration-150"
              onClick={() => {
                setIsAnimating(false)
                setTimeout(onClose, 300)
              }}
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Toast
```

## File: components/HomeTab.tsx
```

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';
import { levelsData } from '../lib/data';
import { Level, LernPaket } from '../types';
import WordList from './WordList';
import LernenMode from './LernenMode';

export default function HomeTab() {
  const [selectedLevel, setSelectedLevel] = useState<number>(0);
  const [selectedPackage, setSelectedPackage] = useState<LernPaket | null>(null);
  const [learningMode, setLearningMode] = useState<LernPaket | null>(null);
  const [showModeSelection, setShowModeSelection] = useState(false);
  const [selectedPackageForMode, setSelectedPackageForMode] = useState<LernPaket | null>(null);
  const [packageStats, setPackageStats] = useState<Record<string, { progress: number; lastScore: number; lastMode: string; wordsPracticed: number }>>({});

  const levels = [
    { level: 'A1' as Level, title: 'Anfänger', color: 'from-emerald-500 via-emerald-400 to-emerald-300', emoji: '🌱' },
    { level: 'A2' as Level, title: 'Grundkenntnisse', color: 'from-blue-500 via-blue-400 to-blue-300', emoji: '🌿' },
    { level: 'B1' as Level, title: 'Mittelstufe', color: 'from-yellow-500 via-yellow-400 to-yellow-300', emoji: '🌳' },
    { level: 'B2' as Level, title: 'Selbstständig', color: 'from-orange-500 via-orange-400 to-orange-300', emoji: '🔥' },
    { level: 'C1' as Level, title: 'Fortgeschritten', color: 'from-red-500 via-red-400 to-red-300', emoji: '⭐' }
  ];

  const currentLevelData = levelsData.find(l => l.level === levels[selectedLevel].level);
  const currentLevelPackages = currentLevelData?.lernPakete || [];

  const totalWords = currentLevelPackages.reduce((sum, pkg) => sum + pkg.words.length, 0);
  const completedWords = currentLevelPackages.reduce((sum, pkg) => {
    return sum + Math.round((pkg.progress || 0) / 100 * pkg.words.length);
  }, 0);
  const overallProgress = totalWords > 0 ? (completedWords / totalWords) * 100 : 0;

  if (learningMode) {
    return (
      <LernenMode
        lernpaket={learningMode}
        onBackClick={() => setLearningMode(null)}
        onComplete={(stats) => {
          setPackageStats(prev => ({
            ...prev,
            [learningMode.id]: {
              progress: 100,
              lastScore: stats.score,
              lastMode: stats.mode,
              wordsPracticed: stats.wordsPracticed
            }
          }));
          setLearningMode(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-full bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-y-auto pb-24 safe-pb">
        <div className={`bg-gradient-to-b ${levels[selectedLevel].color} px-4 py-4 relative`}>
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-3">
              <button
                onClick={() => setSelectedLevel(Math.max(0, selectedLevel - 1))}
                disabled={selectedLevel === 0}
                className="p-1.5 hover:bg-white/20 rounded-lg transition disabled:opacity-30"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md mb-1.5 border border-white/50 text-3xl mx-auto">
                  {levels[selectedLevel].emoji}
                </div>
                <h2 className="text-lg font-bold text-white">{levels[selectedLevel].level}</h2>
                <p className="text-white/80 text-xs">{levels[selectedLevel].title}</p>
              </div>

              <button
                onClick={() => setSelectedLevel(Math.min(levels.length - 1, selectedLevel + 1))}
                disabled={selectedLevel === levels.length - 1}
                className="p-1.5 hover:bg-white/20 rounded-lg transition disabled:opacity-30"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="flex gap-1">
              {levels.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedLevel(idx)}
                  className={`transition-all duration-300 rounded-full ${idx === selectedLevel
                    ? 'w-6 h-1.5 bg-white shadow-lg'
                    : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/70'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">Lernpfad</h3>

          <div className="space-y-8">
            {currentLevelPackages.map((pkg) => {
              return (
                <div key={pkg.id} className="flex gap-4">
                  <div className="flex-1">
                    <div className="p-6 rounded-lg bg-white border border-gray-200 hover:border-gray-300 transition-all">
                      <h3 className="font-semibold text-gray-900 text-sm">{pkg.title}</h3>
                      {pkg.lektionAngabe && (
                        <p className="text-xs text-gray-500 mt-1">{pkg.lektionAngabe}</p>
                      )}
                    </div>

                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => setSelectedPackage(pkg)}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-white border border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-all active:scale-95"
                      >
                        Wörter
                      </button>
                      <button
                        className="flex-1 py-2.5 px-3 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-all active:scale-95 shadow-sm"
                        onClick={() => {
                          // Logic to be applied later
                        }}
                      >
                        Lernen
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPackageForMode(pkg);
                          setShowModeSelection(true);
                        }}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-white border border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-all active:scale-95"
                      >
                        Prüfen
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-end w-32">
                    {packageStats[pkg.id] ? (
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{packageStats[pkg.id].lastScore}%</div>
                        <div className="text-xs text-gray-500">{packageStats[pkg.id].wordsPracticed} Wörter</div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">{packageStats[pkg.id].lastMode}</div>
                      </div>
                    ) : (
                      <div className="text-right">
                        <div className="text-xs text-gray-400 italic">Noch nicht geprüft</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-4 pb-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">{levels[selectedLevel].level} Fortschritt</h3>
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <div className="text-2xl font-bold text-blue-600">
                  {completedWords}
                </div>
                <div className="text-xs text-gray-600 mt-1">von {totalWords} Wörtern</div>
              </div>
              <div className="flex-1 h-12 bg-gray-100 rounded-lg flex items-end overflow-hidden">
                <div
                  className="w-full bg-gradient-to-b from-blue-400 to-blue-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${overallProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50 animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto safe-pb">
            <WordList
              lernpaket={selectedPackage}
              onBackClick={() => setSelectedPackage(null)}
              onStartLearning={(pkg) => {
                setSelectedPackage(null);
                setLearningMode(pkg);
              }}
              onStartQuiz={() => {}}
            />
          </div>
        </div>
      )}

      {showModeSelection && selectedPackageForMode && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50 animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-3xl p-6 pb-12 safe-pb">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Modus wählen</h3>
              <button
                onClick={() => setShowModeSelection(false)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setLearningMode(selectedPackageForMode);
                  setShowModeSelection(false);
                  setSelectedPackageForMode(null);
                }}
                className="w-full p-4 rounded-xl bg-blue-50 border-2 border-blue-500 flex items-center gap-4 hover:bg-blue-100 transition-all active:scale-95"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl">
                  📝
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Multiple Choice</div>
                  <div className="text-xs text-gray-600">Wähle die richtige Antwort aus 4 Optionen</div>
                </div>
              </button>

              <button
                disabled
                className="w-full p-4 rounded-xl bg-gray-50 border-2 border-gray-200 flex items-center gap-4 opacity-60 cursor-not-allowed"
              >
                <div className="w-10 h-10 rounded-full bg-gray-300 text-white flex items-center justify-center text-xl">
                  ⌨️
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Schreiben</div>
                  <div className="text-xs text-gray-600">Bald verfügbar</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

```

## File: components/WordList.tsx
```

import React, { useState } from 'react';
import { LernPaket } from '../types';
import { ChevronLeft } from './Icons';

interface WordListProps {
  lernpaket: LernPaket;
  onBackClick: () => void;
  onStartLearning: (lernpaket: LernPaket) => void;
  onStartQuiz?: (lernpaket: LernPaket) => void;
}

export default function WordList({
  lernpaket,
  onBackClick,
  onStartLearning,
  onStartQuiz
}: WordListProps) {
  const [expandedWord, setExpandedWord] = useState<string | null>(null);
  const [showModeSelection, setShowModeSelection] = useState(false);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onBackClick} />

      {/* Slide-up panel */}
      <div className="fixed bottom-0 left-0 right-0 z-50 h-[85vh] flex flex-col bg-white rounded-t-3xl shadow-2xl">
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200 px-4 py-4 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackClick}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">
                {lernpaket.title}
              </h2>
              <p className="text-sm text-gray-600">
                {lernpaket.words.length} Wörter
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Word List */}
        <div className="flex-1 overflow-y-auto bg-gray-50 min-h-0">
          <div className="max-w-2xl mx-auto px-4 py-4 space-y-2 pb-6">
            {lernpaket.words.map((word, idx) => (
              <div key={word.id}>
                {/* Word Header Button */}
                <button
                  onClick={() => setExpandedWord(expandedWord === word.id ? null : word.id)}
                  className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-900">{word.german}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{word.category}</p>
                      </div>
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${expandedWord === word.id ? 'rotate-180' : ''
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>

                {/* Word Details Dropdown */}
                {expandedWord === word.id && (
                  <div className="bg-white rounded-lg border border-blue-200 border-t-0 p-4 space-y-3">
                    {/* Uzbek Translation */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
                      <p className="text-xs font-semibold text-blue-700 mb-1">O'ZBEK</p>
                      <p className="text-lg font-bold text-blue-900">{word.uzbek}</p>
                    </div>

                    {/* Russian Translation */}
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
                      <p className="text-xs font-semibold text-purple-700 mb-1">РУССКИЙ</p>
                      <p className="text-lg font-bold text-purple-900">{word.russian}</p>
                    </div>

                    {/* Examples */}
                    {word.examples.length > 0 && (
                      <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg p-3 border border-green-200">
                        <p className="text-xs font-semibold text-green-700 mb-2">BEISPIELE</p>
                        {word.examples.slice(0, 2).map((ex, i) => (
                          <div key={i} className="space-y-2 mb-2">
                            <div>
                              <p className="text-xs text-green-600 font-medium">🇩🇪 Deutsch</p>
                              <p className="text-sm text-gray-800 italic">{ex.german}</p>
                            </div>
                            <div>
                              <p className="text-xs text-green-600 font-medium">🇺🇿 O'zbek</p>
                              <p className="text-sm text-gray-800">{ex.uzbek}</p>
                            </div>
                            <div>
                              <p className="text-xs text-green-600 font-medium">🇷🇺 Русский</p>
                              <p className="text-sm text-gray-800">{ex.russian}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Button */}
        <div className="flex-shrink-0 bg-white border-t border-gray-200 p-4 pb-24 safe-pb">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => setShowModeSelection(true)}
              className="w-full py-3 px-6 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-2xl font-semibold text-base transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              Prüfung starten
            </button>
          </div>
        </div>
      </div>

      {/* Mode Selection Modal */}
      {showModeSelection && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-[60] animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-3xl p-6 pb-12 safe-pb">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Modus wählen</h3>
              <button
                onClick={() => setShowModeSelection(false)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  onStartLearning(lernpaket);
                  setShowModeSelection(false);
                }}
                className="w-full p-4 rounded-xl bg-blue-50 border-2 border-blue-500 flex items-center gap-4 hover:bg-blue-100 transition-all active:scale-95"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl">
                  📝
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Multiple Choice</div>
                  <div className="text-xs text-gray-600">Wähle die richtige Antwort aus 4 Optionen</div>
                </div>
              </button>

              <button
                disabled
                className="w-full p-4 rounded-xl bg-gray-50 border-2 border-gray-200 flex items-center gap-4 opacity-60 cursor-not-allowed"
              >
                <div className="w-10 h-10 rounded-full bg-gray-300 text-white flex items-center justify-center text-xl">
                  ⌨️
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Schreiben</div>
                  <div className="text-xs text-gray-600">Bald verfügbar</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

```

## File: components/AvatarSelector.tsx
```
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
```

## File: components/ui/Image.tsx
```
import React from 'react';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  width?: number;
  height?: number;
}

// Simple wrapper to replace next/image behavior with standard img
const Image: React.FC<ImageProps> = ({ src, alt, width, height, className, ...props }) => {
  return (
    <img 
      src={src as string} 
      alt={alt} 
      width={width} 
      height={height} 
      className={className} 
      {...props} 
    />
  );
};

export default Image;
```

## File: lib/learningSituations.ts
```
// Learning situations for Status 1 exercises
export interface Situation {
  uzbek: string;
  russian: string;
}

export const learningSituations: { [key: string]: Situation } = {
  // Animals
  'der Hund': {
    uzbek: "Ko'chada ketayotib, yoningizdan juda yoqimli it o'tib qoladi. Siz do'stingizga bu hayvon haqida nemis tilida gapirmoqchisiz. 'It' so'zini nemis tilida qanday aytardingiz?",
    russian: "Вы идёте по улице, мимо вас пробегает очень милая собака. Вы хотите рассказать о ней другу по-немецки. Как бы вы сказали по-немецки «собака»?"
  },
  'die Katze': {
    uzbek: "Uyda yumshoq, miyovlaydigan jonzot yoningizga kelib, tizzangizga chiqadi. Siz uni erkalab, nemis tilida tilga olmoqchisiz. 'Mushuk' so'zini nemis tilida qanday aytardingiz?",
    russian: "Дома к вам подходит мягкое животное, оно мяукает и запрыгивает к вам на колени. Вы гладите его и хотите назвать его по-немецки. Как бы вы сказали по-немецки «кошка»?"
  },
  // Adding placeholder for generic situations to avoid empty lookup issues in demo
  'default': {
    uzbek: "Bu so'zni nemis tilida qanday aytardingiz?",
    russian: "Как бы вы сказали это слово по-немецки?"
  }
};
```

## File: lib/data.ts
```
import { LevelData, LernPaket } from '../types';

const a1LernPakete: LernPaket[] = [
  {
    "id": "a1-intro-1",
    "title": "Sich vorstellen",
    "description": "Begrüßung, Namen und Herkunft",
    "lektionAngabe": "Lektion 1, Teil 1",
    "level": "A1",
    "progress": 0,
    "words": [
      {
        "id": "word-1",
        "german": "sich vorstellen",
        "russian": "представиться",
        "uzbek": "o'zini tanishtirmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich möchte mich kurz vorstellen.",
            "russian": "Я хотел бы коротко представиться.",
            "uzbek": "Men o'zimni qisqacha tanishtirmoqchiman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "прощаться",
            "спрашивать",
            "отвечать",
            "благодарить",
            "извиняться",
            "понимать",
            "учить"
          ],
          "uzbek": [
            "xayrlashmoq",
            "so'ramoq",
            "javob bermoq",
            "minnatdorchilik bildirmoq",
            "kechirim so'ramoq",
            "tushunmoq",
            "o'rganmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-2",
        "german": "der Name",
        "russian": "имя",
        "uzbek": "ism",
        "category": "Nomen",
        "examples": [
          {
            "german": "Mein Name ist Lisa.",
            "russian": "Меня зовут Лиза.",
            "uzbek": "Mening ismim Liza."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "фамилия",
            "город",
            "адрес",
            "страна",
            "улица",
            "язык",
            "номер"
          ],
          "uzbek": [
            "familiya",
            "shahar",
            "manzil",
            "mamlakat",
            "ko'cha",
            "til",
            "raqam"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-3",
        "german": "mein",
        "russian": "мой",
        "uzbek": "mening",
        "category": "Possessivpronomen",
        "examples": [
          {
            "german": "Das ist mein Buch.",
            "russian": "Это моя книга.",
            "uzbek": "Bu mening kitobim."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "твой",
            "ваш",
            "его",
            "её",
            "их",
            "наш",
            "этот"
          ],
          "uzbek": [
            "seni",
            "sizning",
            "uning",
            "uning (ayol)",
            "ularning",
            "bizning",
            "bu"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-4",
        "german": "dein",
        "russian": "твой",
        "uzbek": "sening",
        "category": "Possessivpronomen",
        "examples": [
          {
            "german": "Ist das dein Stift?",
            "russian": "Это твоя ручка?",
            "uzbek": "Bu sening ruchkangmi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "мой",
            "наш",
            "их",
            "его",
            "её",
            "ваш",
            "тот"
          ],
          "uzbek": [
            "mening",
            "bizning",
            "ularning",
            "uning",
            "uning (ayol)",
            "sizning",
            "o'sha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-5",
        "german": "Ihr",
        "russian": "Ваш (вежливо)",
        "uzbek": "Sizning (hurmat)",
        "category": "Possessivpronomen",
        "examples": [
          {
            "german": "Wie ist Ihr Name?",
            "russian": "Как Ваше имя?",
            "uzbek": "Ismingiz nima?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "твой",
            "мой",
            "её",
            "его",
            "наш",
            "их",
            "свой"
          ],
          "uzbek": [
            "sening",
            "mening",
            "uning",
            "uning (erkak)",
            "bizning",
            "ularning",
            "o'z"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-6",
        "german": "der Vorname",
        "russian": "имя (личное)",
        "uzbek": "ism (shaxsiy)",
        "category": "Nomen",
        "examples": [
          {
            "german": "Mein Vorname ist Thomas.",
            "russian": "Мое имя - Томас.",
            "uzbek": "Mening ismim Tomas."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "фамилия",
            "отчество",
            "прозвище",
            "название",
            "подпись",
            "буква",
            "слово"
          ],
          "uzbek": [
            "familiya",
            "otasining ismi",
            "laqab",
            "nom",
            "imzo",
            "harf",
            "so'z"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-7",
        "german": "der Nachname",
        "russian": "фамилия",
        "uzbek": "familiya",
        "category": "Nomen",
        "examples": [
          {
            "german": "Wie ist Ihr Nachname?",
            "russian": "Какая у Вас фамилия?",
            "uzbek": "Familiyangiz nima?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "имя",
            "адрес",
            "город",
            "отчество",
            "профессия",
            "страна",
            "улица"
          ],
          "uzbek": [
            "ism",
            "manzil",
            "shahar",
            "otasining ismi",
            "kasb",
            "mamlakat",
            "ko'cha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-8",
        "german": "buchstabieren",
        "russian": "произносить по буквам",
        "uzbek": "harflab aytmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Können Sie das bitte buchstabieren?",
            "russian": "Вы можете произнести это по буквам?",
            "uzbek": "Buni harflab aytib bera olasizmi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "читать",
            "писать",
            "говорить",
            "считать",
            "спрашивать",
            "рисовать",
            "повторять"
          ],
          "uzbek": [
            "o'qimoq",
            "yozmoq",
            "gapirmoq",
            "sanamoq",
            "so'ramoq",
            "chizmoq",
            "takrorlamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-9",
        "german": "heißen",
        "russian": "называться / зваться",
        "uzbek": "atalmoq / ismi bo'lmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich heiße Sarah.",
            "russian": "Меня зовут Сара.",
            "uzbek": "Mening ismim Sara."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "жить",
            "работать",
            "идти",
            "знать",
            "уметь",
            "любить",
            "видеть"
          ],
          "uzbek": [
            "yashamoq",
            "ishlamoq",
            "bormoq",
            "bilmoq",
            "qila olmoq",
            "sevmoq",
            "ko'rmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-10",
        "german": "sein (er ist)",
        "russian": "быть (он есть)",
        "uzbek": "bo'lmoq (u ...dir)",
        "category": "Verben",
        "examples": [
          {
            "german": "Er ist Lehrer.",
            "russian": "Он учитель.",
            "uzbek": "U o'qituvchi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "иметь",
            "делать",
            "говорить",
            "идти",
            "становиться",
            "оставаться",
            "получать"
          ],
          "uzbek": [
            "bor bo'lmoq",
            "qilmoq",
            "gapirmoq",
            "yurmoq",
            "bo'lmoq (o'zgarmoq)",
            "qolmoq",
            "olmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-11",
        "german": "wohnen",
        "russian": "жить / проживать",
        "uzbek": "yashamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich wohne in Berlin.",
            "russian": "Я живу в Берлине.",
            "uzbek": "Men Berlinda yashayman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "работать",
            "учиться",
            "путешествовать",
            "спать",
            "есть",
            "играть",
            "гулять"
          ],
          "uzbek": [
            "ishlamoq",
            "o'qimoq",
            "sayohat qilmoq",
            "uxlamoq",
            "yemoq",
            "o'ynamoq",
            "sayr qilmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-12",
        "german": "in",
        "russian": "в",
        "uzbek": "...da (ichida)",
        "category": "Präpositionen",
        "examples": [
          {
            "german": "Er wohnt in München.",
            "russian": "Он живет в Мюнхене.",
            "uzbek": "U Myunxenda yashaydi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "на",
            "из",
            "под",
            "над",
            "у",
            "с",
            "для"
          ],
          "uzbek": [
            "ustida",
            "...dan",
            "tagida",
            "tepasida",
            "yonida",
            "bilan",
            "uchun"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-13",
        "german": "die Stadt",
        "russian": "город",
        "uzbek": "shahar",
        "category": "Nomen",
        "examples": [
          {
            "german": "Die Stadt ist groß.",
            "russian": "Город большой.",
            "uzbek": "Shahar katta."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "деревня",
            "страна",
            "улица",
            "дом",
            "площадь",
            "парк",
            "магазин"
          ],
          "uzbek": [
            "qishloq",
            "mamlakat",
            "ko'cha",
            "uy",
            "maydon",
            "bog'",
            "do'kon"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-14",
        "german": "wie",
        "russian": "как",
        "uzbek": "qanday / qanaqa",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Wie heißt du?",
            "russian": "Как тебя зовут?",
            "uzbek": "Isming nima?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "где",
            "кто",
            "что",
            "когда",
            "почему",
            "сколько",
            "куда"
          ],
          "uzbek": [
            "qayerda",
            "kim",
            "nima",
            "qachon",
            "nima uchun",
            "qancha",
            "qayerga"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-15",
        "german": "wer",
        "russian": "кто",
        "uzbek": "kim",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Wer bist du?",
            "russian": "Кто ты?",
            "uzbek": "Sen kimsan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "как",
            "где",
            "когда",
            "что",
            "почему",
            "чей",
            "какой"
          ],
          "uzbek": [
            "qanday",
            "qayerda",
            "qachon",
            "nima",
            "nima uchun",
            "kimning",
            "qanaqa"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-16",
        "german": "wo",
        "russian": "где",
        "uzbek": "qayerda",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Wo wohnst du?",
            "russian": "Где ты живешь?",
            "uzbek": "Sen qayerda yashaysan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "кто",
            "откуда",
            "почему",
            "когда",
            "как",
            "куда",
            "что"
          ],
          "uzbek": [
            "kim",
            "qayerdan",
            "nima uchun",
            "qachon",
            "qanday",
            "qayerga",
            "nima"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-17",
        "german": "woher",
        "russian": "откуда",
        "uzbek": "qayerdan",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Woher kommst du?",
            "russian": "Откуда ты родом?",
            "uzbek": "Sen qayerdansan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "куда",
            "где",
            "когда",
            "как",
            "кто",
            "почему",
            "зачем"
          ],
          "uzbek": [
            "qayerga",
            "qayerda",
            "qachon",
            "qanday",
            "kim",
            "nima uchun",
            "nimaga"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-18",
        "german": "Das ist Herr/Frau ...",
        "russian": "Это господин/госпожа ...",
        "uzbek": "Bu janob/xonim ...",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Das ist Frau Müller.",
            "russian": "Это госпожа Мюллер.",
            "uzbek": "Bu xonim Myuller."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Я господин...",
            "Ты госпожа...",
            "Мы...",
            "Привет, ...",
            "До свидания, ...",
            "Как дела, ...",
            "Спасибо, ..."
          ],
          "uzbek": [
            "Men janob...",
            "Sen xonim...",
            "Biz...",
            "Salom, ...",
            "Xayr, ...",
            "Ishlar qalay, ...",
            "Rahmat, ..."
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-19",
        "german": "die E-Mail-Adresse",
        "russian": "адрес электронной почты",
        "uzbek": "elektron pochta manzili",
        "category": "Nomen",
        "examples": [
          {
            "german": "Hast du eine E-Mail-Adresse?",
            "russian": "У тебя есть адрес электронной почты?",
            "uzbek": "Send elektron pochta manzili bormi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "номер телефона",
            "улица",
            "дом",
            "почтовый индекс",
            "веб-сайт",
            "пароль",
            "логин"
          ],
          "uzbek": [
            "telefon raqami",
            "ko'cha",
            "uy",
            "pochta indeksi",
            "veb-sayt",
            "parol",
            "login"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-20",
        "german": "die Handynummer",
        "russian": "номер мобильного телефона",
        "uzbek": "uyali telefon raqami",
        "category": "Nomen",
        "examples": [
          {
            "german": "Meine Handynummer ist neu.",
            "russian": "Мой номер мобильного телефона новый.",
            "uzbek": "Mening uyali telefon raqamim yangi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "почта",
            "адрес",
            "город",
            "домашний телефон",
            "код страны",
            "имя",
            "фамилия"
          ],
          "uzbek": [
            "pochta",
            "manzil",
            "shahar",
            "uy telefoni",
            "mamlakat kodi",
            "ism",
            "familiya"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-21",
        "german": "die Telefonnummer",
        "russian": "номер телефона",
        "uzbek": "telefon raqami",
        "category": "Nomen",
        "examples": [
          {
            "german": "Wie ist deine Telefonnummer?",
            "russian": "Какой у тебя номер телефона?",
            "uzbek": "Telefon raqaming qanaqa?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "фамилия",
            "имя",
            "страна",
            "адрес",
            "email",
            "день рождения",
            "возраст"
          ],
          "uzbek": [
            "familiya",
            "ism",
            "mamlakat",
            "manzil",
            "email",
            "tug'ilgan kun",
            "yosh"
          ]
        },
        "level": "A1"
      }
    ]
  },
  {
    "id": "a1-intro-2",
    "title": "Länder & Sprachen",
    "description": "Herkunft, Sprachen und Begrüßungen",
    "lektionAngabe": "Lektion 1, Teil 2",
    "level": "A1",
    "progress": 0,
    "words": [
      {
        "id": "p2-1",
        "german": "Deutschland",
        "russian": "Германия",
        "uzbek": "Germaniya",
        "category": "Länder",
        "examples": [
          {
            "german": "Ich wohne in Deutschland.",
            "russian": "Я живу в Германии.",
            "uzbek": "Men Germaniyada yashayman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Австрия",
            "Швейцария",
            "Франция",
            "Испания",
            "Италия",
            "Россия",
            "США"
          ],
          "uzbek": [
            "Avstriya",
            "Shveytsariya",
            "Fransiya",
            "Ispaniya",
            "Italiya",
            "Rossiya",
            "AQSH"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-2",
        "german": "Österreich",
        "russian": "Австрия",
        "uzbek": "Avstriya",
        "category": "Länder",
        "examples": [
          {
            "german": "Wien ist in Österreich.",
            "russian": "Вена находится в Австрии.",
            "uzbek": "Vena Avstriyada."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Германия",
            "Швейцария",
            "Польша",
            "Венгрия",
            "Чехия",
            "Словакия",
            "Бельгия"
          ],
          "uzbek": [
            "Germaniya",
            "Shveytsariya",
            "Polsha",
            "Vengriya",
            "Chexiya",
            "Slovakiya",
            "Belgiya"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-3",
        "german": "die Schweiz",
        "russian": "Швейцария",
        "uzbek": "Shveytsariya",
        "category": "Länder",
        "examples": [
          {
            "german": "Bern ist die Hauptstadt der Schweiz.",
            "russian": "Берн — столица Швейцарии.",
            "uzbek": "Bern — Shveytsariya poytaxti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Швеция",
            "Германия",
            "Нидерланды",
            "Дания",
            "Норвегия",
            "Финляндия",
            "Австрия"
          ],
          "uzbek": [
            "Shvetsiya",
            "Germaniya",
            "Niderlandiya",
            "Daniya",
            "Norvegiya",
            "Finlyandiya",
            "Avstriya"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-4",
        "german": "das Land",
        "russian": "страна",
        "uzbek": "mamlakat",
        "category": "Nomen",
        "examples": [
          {
            "german": "Welches Land ist das?",
            "russian": "Какая это страна?",
            "uzbek": "Bu qaysi mamlakat?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "город",
            "деревня",
            "континент",
            "остров",
            "регион",
            "область",
            "район"
          ],
          "uzbek": [
            "shahar",
            "qishloq",
            "qit'a",
            "orol",
            "mintaqa",
            "viloyat",
            "tuman"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-5",
        "german": "kommen",
        "russian": "приходить / приезжать (быть родом)",
        "uzbek": "kelmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Woher kommen Sie?",
            "russian": "Откуда Вы родом?",
            "uzbek": "Siz qayerdan kelgansiz?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "уходить",
            "идти",
            "бежать",
            "лететь",
            "жить",
            "работать",
            "спать"
          ],
          "uzbek": [
            "ketmoq",
            "yurmoq",
            "yugurmoq",
            "uchmoq",
            "yashamoq",
            "ishlamoq",
            "uxlamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-6",
        "german": "aus",
        "russian": "из",
        "uzbek": "...dan",
        "category": "Präpositionen",
        "examples": [
          {
            "german": "Er kommt aus Spanien.",
            "russian": "Он из Испании.",
            "uzbek": "U Ispaniyadan."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "в",
            "на",
            "под",
            "над",
            "к",
            "с",
            "для"
          ],
          "uzbek": [
            "...da",
            "ustida",
            "tagida",
            "tepasida",
            "yonida",
            "bilan",
            "uchun"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-7",
        "german": "die Sprache",
        "russian": "язык (речь)",
        "uzbek": "til",
        "category": "Nomen",
        "examples": [
          {
            "german": "Die deutsche Sprache ist schwer.",
            "russian": "Немецкий язык трудный.",
            "uzbek": "Nemis tili qiyin."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "слово",
            "буква",
            "предложение",
            "книга",
            "текст",
            "голос",
            "звук"
          ],
          "uzbek": [
            "so'z",
            "harf",
            "gap",
            "kitob",
            "matn",
            "ovoz",
            "tovush"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-8",
        "german": "lernen",
        "russian": "учить / изучать",
        "uzbek": "o'rganmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich lerne Deutsch.",
            "russian": "Я учу немецкий.",
            "uzbek": "Men nemis tilini o'rganayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "преподавать",
            "забывать",
            "знать",
            "читать",
            "писать",
            "говорить",
            "слышать"
          ],
          "uzbek": [
            "o'qitmoq",
            "unutmoq",
            "bilmoq",
            "o'qimoq",
            "yozmoq",
            "gapirmoq",
            "eshitmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-9",
        "german": "sprechen (er spricht)",
        "russian": "говорить (он говорит)",
        "uzbek": "gapirmoq (u gapiradi)",
        "category": "Verben",
        "examples": [
          {
            "german": "Er spricht gut Englisch.",
            "russian": "Он хорошо говорит по-английски.",
            "uzbek": "U ingliz tilida yaxshi gapiradi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "молчать",
            "слушать",
            "слышать",
            "кричать",
            "шептать",
            "петь",
            "думать"
          ],
          "uzbek": [
            "jim turmoq",
            "tinglamoq",
            "eshitmoq",
            "baqirmoq",
            "pichirlamoq",
            "kuylamoq",
            "o'ylamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-10",
        "german": "Welche Sprachen sprechen Sie?",
        "russian": "На каких языках Вы говорите?",
        "uzbek": "Siz qaysi tillarda gaplashasiz?",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Ich spreche Deutsch und Englisch.",
            "russian": "Я говорю по-немецки и по-английски.",
            "uzbek": "Men nemis va ingliz tillarida gaplashaman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Как вас зовут?",
            "Где вы живете?",
            "Откуда вы?",
            "Сколько вам лет?",
            "Кем вы работаете?",
            "Что вы делаете?",
            "Как дела?"
          ],
          "uzbek": [
            "Ismingiz nima?",
            "Qayerda yashaysiz?",
            "Qayerdansiz?",
            "Yoshingiz nechada?",
            "Kim bo'lib ishlaysiz?",
            "Nima qilyapsiz?",
            "Ishlar qalay?"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-11",
        "german": "Deutsch",
        "russian": "немецкий язык",
        "uzbek": "nemis tili",
        "category": "Sprachen",
        "examples": [
          {
            "german": "Deutsch ist interessant.",
            "russian": "Немецкий язык интересный.",
            "uzbek": "Nemis tili qiziqarli."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Английский",
            "Французский",
            "Испанский",
            "Итальянский",
            "Русский",
            "Китайский",
            "Арабский"
          ],
          "uzbek": [
            "Ingliz tili",
            "Fransuz tili",
            "Ispan tili",
            "Italyan tili",
            "Rus tili",
            "Xitoy tili",
            "Arab tili"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-12",
        "german": "Hallo!",
        "russian": "Привет!",
        "uzbek": "Salom!",
        "category": "Grüße",
        "examples": [
          {
            "german": "Hallo, wie geht's?",
            "russian": "Привет, как дела?",
            "uzbek": "Salom, ishlar qalay?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Пока",
            "До свидания",
            "Спокойной ночи",
            "Спасибо",
            "Пожалуйста",
            "Извините",
            "Нет"
          ],
          "uzbek": [
            "Xayr",
            "Ko'rishguncha",
            "Xayrli tun",
            "Rahmat",
            "Arzimaydi",
            "Kechirasiz",
            "Yo'q"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-13",
        "german": "Guten Morgen.",
        "russian": "Доброе утро.",
        "uzbek": "Xayrli tong.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Guten Morgen, Herr Müller!",
            "russian": "Доброе утро, господин Мюллер!",
            "uzbek": "Xayrli tong, janob Myuller!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Добрый вечер",
            "Спокойной ночи",
            "До свидания",
            "Привет",
            "Как дела",
            "Спасибо",
            "Пожалуйста"
          ],
          "uzbek": [
            "Xayrli kech",
            "Xayrli tun",
            "Xayr",
            "Salom",
            "Ishlar qalay",
            "Rahmat",
            "Arzimaydi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-14",
        "german": "Guten Tag.",
        "russian": "Добрый день.",
        "uzbek": "Xayrli kun.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Guten Tag, wie kann ich helfen?",
            "russian": "Добрый день, чем могу помочь?",
            "uzbek": "Xayrli kun, qanday yordam bera olaman?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Доброе утро",
            "Спокойной ночи",
            "Пока",
            "Привет",
            "Извините",
            "Спасибо",
            "Да"
          ],
          "uzbek": [
            "Xayrli tong",
            "Xayrli tun",
            "Xayr",
            "Salom",
            "Kechirasiz",
            "Rahmat",
            "Ha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-15",
        "german": "Guten Abend.",
        "russian": "Добрый вечер.",
        "uzbek": "Xayrli kech.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Guten Abend, meine Damen und Herren.",
            "russian": "Добрый вечер, дамы и господа.",
            "uzbek": "Xayrli kech, xonimlar va janoblar."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Доброе утро",
            "Добрый день",
            "Спокойной ночи",
            "До свидания",
            "Привет",
            "Как дела",
            "Спасибо"
          ],
          "uzbek": [
            "Xayrli tong",
            "Xayrli kun",
            "Xayrli tun",
            "Xayr",
            "Salom",
            "Ishlar qalay",
            "Rahmat"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-16",
        "german": "Gute Nacht.",
        "russian": "Спокойной ночи.",
        "uzbek": "Xayrli tun.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Schlaf gut, gute Nacht!",
            "russian": "Спи хорошо, спокойной ночи!",
            "uzbek": "Yaxshi uxla, xayrli tun!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Доброе утро",
            "Добрый день",
            "Добрый вечер",
            "Привет",
            "Здравствуй",
            "Спасибо",
            "Пожалуйста"
          ],
          "uzbek": [
            "Xayrli tong",
            "Xayrli kun",
            "Xayrli kech",
            "Salom",
            "Assalomu alaykum",
            "Rahmat",
            "Arzimaydi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-17",
        "german": "Tschüs.",
        "russian": "Пока.",
        "uzbek": "Xayr.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Tschüs, bis morgen!",
            "russian": "Пока, до завтра!",
            "uzbek": "Xayr, ertagacha!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Привет",
            "Здравствуй",
            "Доброе утро",
            "Добрый день",
            "Спасибо",
            "Пожалуйста",
            "Да"
          ],
          "uzbek": [
            "Salom",
            "Assalomu alaykum",
            "Xayrli tong",
            "Xayrli kun",
            "Rahmat",
            "Arzimaydi",
            "Ha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-18",
        "german": "Ciao.",
        "russian": "Чао (Пока).",
        "uzbek": "Chao (Xayr).",
        "category": "Grüße",
        "examples": [
          {
            "german": "Ciao, mach's gut!",
            "russian": "Чао, всего хорошего!",
            "uzbek": "Chao, yaxshi qol!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Привет",
            "Доброе утро",
            "Как дела",
            "Спасибо",
            "Пожалуйста",
            "Извините",
            "Хорошо"
          ],
          "uzbek": [
            "Salom",
            "Xayrli tong",
            "Ishlar qalay",
            "Rahmat",
            "Arzimaydi",
            "Kechirasiz",
            "Yaxshi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-19",
        "german": "Bis bald!",
        "russian": "До скорого!",
        "uzbek": "Tez orada ko'rishguncha!",
        "category": "Grüße",
        "examples": [
          {
            "german": "Wir sehen uns. Bis bald!",
            "russian": "Увидимся. До скорого!",
            "uzbek": "Ko'rishamiz. Tez orada ko'rishguncha!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Прощай",
            "Никогда",
            "Вчера",
            "Сегодня",
            "Привет",
            "Доброе утро",
            "Спасибо"
          ],
          "uzbek": [
            "Alvido",
            "Hech qachon",
            "Kecha",
            "Bugun",
            "Salom",
            "Xayrli tong",
            "Rahmat"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-20",
        "german": "Auf Wiedersehen.",
        "russian": "До свидания.",
        "uzbek": "Ko'rishguncha (Rasmiy xayrlashuv).",
        "category": "Grüße",
        "examples": [
          {
            "german": "Auf Wiedersehen, Herr Schmidt.",
            "russian": "До свидания, господин Шмидт.",
            "uzbek": "Ko'rishguncha, janob Shmidt."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Привет",
            "Здравствуй",
            "Доброе утро",
            "Добрый день",
            "Добрый вечер",
            "Спасибо",
            "Пожалуйста"
          ],
          "uzbek": [
            "Salom",
            "Assalomu alaykum",
            "Xayrli tong",
            "Xayrli kun",
            "Xayrli kech",
            "Rahmat",
            "Arzimaydi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-21",
        "german": "Wie geht's?",
        "russian": "Как дела?",
        "uzbek": "Ishlar qalay?",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Hallo Anna, wie geht's?",
            "russian": "Привет, Анна, как дела?",
            "uzbek": "Salom Anna, ishlar qalay?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Кто это?",
            "Где ты?",
            "Что это?",
            "Который час?",
            "Сколько стоит?",
            "Почему?",
            "Куда идешь?"
          ],
          "uzbek": [
            "Bu kim?",
            "Qayerdasan?",
            "Bu nima?",
            "Soat necha?",
            "Necha pul turadi?",
            "Nima uchun?",
            "Qayerga ketyapsan?"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-22",
        "german": "Sehr gut.",
        "russian": "Очень хорошо.",
        "uzbek": "Juda yaxshi.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Mir geht es sehr gut.",
            "russian": "У меня всё очень хорошо.",
            "uzbek": "Menda hammasi juda yaxshi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Плохо",
            "Ужасно",
            "Так себе",
            "Не очень",
            "Нормально",
            "Грустно",
            "Скучно"
          ],
          "uzbek": [
            "Yomon",
            "Dahshatli",
            "O'rtacha",
            "Unchalik emas",
            "Normal",
            "Xafa",
            "Zerikarli"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-23",
        "german": "Danke, gut.",
        "russian": "Спасибо, хорошо.",
        "uzbek": "Rahmat, yaxshi.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Und dir? - Danke, gut.",
            "russian": "А у тебя? - Спасибо, хорошо.",
            "uzbek": "Sendachi? - Rahmat, yaxshi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Пожалуйста, нет",
            "Извините, плохо",
            "До свидания",
            "Привет",
            "Доброе утро",
            "Не знаю",
            "Может быть"
          ],
          "uzbek": [
            "Arzimaydi, yo'q",
            "Kechirasiz, yomon",
            "Xayr",
            "Salom",
            "Xayrli tong",
            "Bilmayman",
            "Balki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-24",
        "german": "Ganz gut.",
        "russian": "Вполне хорошо / Неплохо.",
        "uzbek": "Yomon emas / Tuzuk.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Wie geht es Ihnen? - Ganz gut.",
            "russian": "Как Ваши дела? - Неплохо.",
            "uzbek": "Ishlaringiz qalay? - Yomon emas."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Очень плохо",
            "Ужасно",
            "Болен",
            "Устал",
            "Голоден",
            "Злой",
            "Сонный"
          ],
          "uzbek": [
            "Juda yomon",
            "Dahshatli",
            "Kasal",
            "Charchagan",
            "Och",
            "Jahldor",
            "Uyqusiragan"
          ]
        },
        "level": "A1"
      }
    ]
  },
  {
    "id": "a1-intro-3",
    "title": "Zahlen & Kommunikation",
    "description": "Zahlen 0-20 und Kursraumsprache",
    "lektionAngabe": "Lektion 1, Teil 3",
    "level": "A1",
    "progress": 0,
    "words": [
      {
        "id": "p3-1",
        "german": "die Zahl",
        "russian": "число",
        "uzbek": "son",
        "category": "Nomen",
        "examples": [
          {
            "german": "Nennen Sie eine Zahl.",
            "russian": "Назовите число.",
            "uzbek": "Son ayting."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "буква",
            "слово",
            "фраза",
            "текст",
            "книга",
            "страница",
            "ручка"
          ],
          "uzbek": [
            "harf",
            "so'z",
            "ibor",
            "matn",
            "kitob",
            "sahifa",
            "ruchka"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-2",
        "german": "null",
        "russian": "ноль",
        "uzbek": "nol",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Null Fehler.",
            "russian": "Ноль ошибок.",
            "uzbek": "Nol xato."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "один",
            "два",
            "три",
            "десять",
            "сто",
            "тысяча",
            "миллион"
          ],
          "uzbek": [
            "bir",
            "ikki",
            "uch",
            "o'n",
            "yuz",
            "ming",
            "million"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-3",
        "german": "eins",
        "russian": "один",
        "uzbek": "bir",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Nummer eins.",
            "russian": "Номер один.",
            "uzbek": "Birinchi raqam."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "два",
            "три",
            "четыре",
            "пять",
            "ноль",
            "десять",
            "двадцать"
          ],
          "uzbek": [
            "ikki",
            "uch",
            "to'rt",
            "besh",
            "nol",
            "o'n",
            "yigirma"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-4",
        "german": "zwei",
        "russian": "два",
        "uzbek": "ikki",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Zwei Euro, bitte.",
            "russian": "Два евро, пожалуйста.",
            "uzbek": "Ikki yevro, iltimos."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "один",
            "три",
            "четыре",
            "шесть",
            "восемь",
            "десять",
            "двенадцать"
          ],
          "uzbek": [
            "bir",
            "uch",
            "to'rt",
            "olti",
            "sakkiz",
            "o'n",
            "o'n ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-5",
        "german": "drei",
        "russian": "три",
        "uzbek": "uch",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Aller guten Dinge sind drei.",
            "russian": "Бог троицу любит (посл.).",
            "uzbek": "Uch marta sinab ko'rish kerak (maqol)."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "один",
            "два",
            "четыре",
            "пять",
            "семь",
            "девять",
            "одиннадцать"
          ],
          "uzbek": [
            "bir",
            "ikki",
            "to'rt",
            "besh",
            "yetti",
            "to'qqiz",
            "o'n bir"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-6",
        "german": "vier",
        "russian": "четыре",
        "uzbek": "to'rt",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Das Auto hat vier Räder.",
            "russian": "У машины четыре колеса.",
            "uzbek": "Mashinaning to'rtta g'ildiragi bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "два",
            "три",
            "пять",
            "шесть",
            "восемь",
            "десять",
            "сорок"
          ],
          "uzbek": [
            "ikki",
            "uch",
            "besh",
            "olti",
            "sakkiz",
            "o'n",
            "qirq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-7",
        "german": "fünf",
        "russian": "пять",
        "uzbek": "besh",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Gib mir fünf!",
            "russian": "Дай пять!",
            "uzbek": "Besh tashla!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "три",
            "четыре",
            "шесть",
            "семь",
            "пятнадцать",
            "пятьдесят",
            "сто"
          ],
          "uzbek": [
            "uch",
            "to'rt",
            "olti",
            "yetti",
            "o'n besh",
            "ellik",
            "yuz"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-8",
        "german": "sechs",
        "russian": "шесть",
        "uzbek": "olti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Ich habe sechs Äpfel.",
            "russian": "У меня шесть яблок.",
            "uzbek": "Menda oltita olma bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "четыре",
            "пять",
            "семь",
            "восемь",
            "шестнадцать",
            "шестьдесят",
            "ноль"
          ],
          "uzbek": [
            "to'rt",
            "besh",
            "yetti",
            "sakkiz",
            "o'n olti",
            "oltmish",
            "nol"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-9",
        "german": "sieben",
        "russian": "семь",
        "uzbek": "yetti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Die Woche hat sieben Tage.",
            "russian": "В неделе семь дней.",
            "uzbek": "Haftada yetti kun bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "пять",
            "шесть",
            "восемь",
            "девять",
            "семнадцать",
            "семьдесят",
            "сто"
          ],
          "uzbek": [
            "besh",
            "olti",
            "sakkiz",
            "to'qqiz",
            "o'n yetti",
            "yetmish",
            "yuz"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-10",
        "german": "acht",
        "russian": "восемь",
        "uzbek": "sakkiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Wir treffen uns um acht.",
            "russian": "Мы встречаемся в восемь.",
            "uzbek": "Biz soat sakkizda uchrashamiz."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "шесть",
            "семь",
            "девять",
            "десять",
            "восемнадцать",
            "восемьдесят",
            "два"
          ],
          "uzbek": [
            "olti",
            "yetti",
            "to'qqiz",
            "o'n",
            "o'n sakkiz",
            "sakson",
            "ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-11",
        "german": "neun",
        "russian": "девять",
        "uzbek": "to'qqiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Ich bin neun Jahre alt.",
            "russian": "Мне девять лет.",
            "uzbek": "Men to'qqiz yoshdaman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "семь",
            "восемь",
            "десять",
            "одиннадцать",
            "девятнадцать",
            "девяносто",
            "три"
          ],
          "uzbek": [
            "yetti",
            "sakkiz",
            "o'n",
            "o'n bir",
            "o'n to'qqiz",
            "to'qson",
            "uch"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-12",
        "german": "zehn",
        "russian": "десять",
        "uzbek": "o'n",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Zählen Sie bis zehn.",
            "russian": "Посчитайте до десяти.",
            "uzbek": "O'ngacha sanang."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "восемь",
            "девять",
            "одиннадцать",
            "двенадцать",
            "двадцать",
            "сто",
            "ноль"
          ],
          "uzbek": [
            "sakkiz",
            "to'qqiz",
            "o'n bir",
            "o'n ikki",
            "yigirma",
            "yuz",
            "nol"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-13",
        "german": "elf",
        "russian": "одиннадцать",
        "uzbek": "o'n bir",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Es ist elf Uhr.",
            "russian": "Сейчас одиннадцать часов.",
            "uzbek": "Soat o'n bir."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "десять",
            "двенадцать",
            "тринадцать",
            "двадцать",
            "один",
            "два",
            "три"
          ],
          "uzbek": [
            "o'n",
            "o'n ikki",
            "o'n uch",
            "yigirma",
            "bir",
            "ikki",
            "uch"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-14",
        "german": "zwölf",
        "russian": "двенадцать",
        "uzbek": "o'n ikki",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Ein Jahr hat zwölf Monate.",
            "russian": "В году двенадцать месяцев.",
            "uzbek": "Bir yilda o'n ikki oy bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "одиннадцать",
            "тринадцать",
            "четырнадцать",
            "двадцать",
            "два",
            "десять",
            "шесть"
          ],
          "uzbek": [
            "o'n bir",
            "o'n uch",
            "o'n to'rt",
            "yigirma",
            "ikki",
            "o'n",
            "olti"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-15",
        "german": "dreizehn",
        "russian": "тринадцать",
        "uzbek": "o'n uch",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Dreizehn ist meine Glückszahl.",
            "russian": "Тринадцать - мое счастливое число.",
            "uzbek": "O'n uch - mening baxtli raqamim."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "двенадцать",
            "четырнадцать",
            "пятнадцать",
            "тридцать",
            "три",
            "десять",
            "один"
          ],
          "uzbek": [
            "o'n ikki",
            "o'n to'rt",
            "o'n besh",
            "o'ttiz",
            "uch",
            "o'n",
            "bir"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-16",
        "german": "vierzehn",
        "russian": "четырнадцать",
        "uzbek": "o'n to'rt",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Er ist vierzehn Jahre alt.",
            "russian": "Ему четырнадцать лет.",
            "uzbek": "U o'n to'rt yoshda."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "тринадцать",
            "пятнадцать",
            "шестнадцать",
            "сорок",
            "четыре",
            "десять",
            "два"
          ],
          "uzbek": [
            "o'n uch",
            "o'n besh",
            "o'n olti",
            "qirq",
            "to'rt",
            "o'n",
            "ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-17",
        "german": "fünfzehn",
        "russian": "пятнадцать",
        "uzbek": "o'n besh",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Das dauert fünfzehn Minuten.",
            "russian": "Это займет пятнадцать минут.",
            "uzbek": "Bu o'n besh daqiqa davom etadi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "четырнадцать",
            "шестнадцать",
            "семнадцать",
            "пятьдесят",
            "пять",
            "десять",
            "три"
          ],
          "uzbek": [
            "o'n to'rt",
            "o'n olti",
            "o'n yetti",
            "ellik",
            "besh",
            "o'n",
            "uch"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-18",
        "german": "sechzehn",
        "russian": "шестнадцать",
        "uzbek": "o'n olti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Sie ist sechzehn.",
            "russian": "Ей шестнадцать.",
            "uzbek": "U o'n oltida."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "пятнадцать",
            "семнадцать",
            "восемнадцать",
            "шестьдесят",
            "шесть",
            "десять",
            "четыре"
          ],
          "uzbek": [
            "o'n besh",
            "o'n yetti",
            "o'n sakkiz",
            "oltmish",
            "olti",
            "o'n",
            "to'rt"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-19",
        "german": "siebzehn",
        "russian": "семнадцать",
        "uzbek": "o'n yetti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Nummer siebzehn, bitte.",
            "russian": "Номер семнадцать, пожалуйста.",
            "uzbek": "O'n yettinchi raqam, iltimos."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "шестнадцать",
            "восемнадцать",
            "девятнадцать",
            "семьдесят",
            "семь",
            "десять",
            "пять"
          ],
          "uzbek": [
            "o'n olti",
            "o'n sakkiz",
            "o'n to'qqiz",
            "yetmish",
            "yetti",
            "o'n",
            "besh"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-20",
        "german": "achtzehn",
        "russian": "восемнадцать",
        "uzbek": "o'n sakkiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Mit achtzehn ist man erwachsen.",
            "russian": "В восемнадцать лет человек становится взрослым.",
            "uzbek": "O'n sakkiz yoshda inson voyaga yetadi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "семнадцать",
            "девятнадцать",
            "двадцать",
            "восемьдесят",
            "восемь",
            "десять",
            "шесть"
          ],
          "uzbek": [
            "o'n yetti",
            "o'n to'qqiz",
            "yigirma",
            "sakson",
            "sakkiz",
            "o'n",
            "olti"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-21",
        "german": "neunzehn",
        "russian": "девятнадцать",
        "uzbek": "o'n to'qqiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Es kostet neunzehn Euro.",
            "russian": "Это стоит девятнадцать евро.",
            "uzbek": "Bu o'n to'qqiz yevro turadi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "восемнадцать",
            "двадцать",
            "девяносто",
            "девять",
            "десять",
            "семнадцать",
            "один"
          ],
          "uzbek": [
            "o'n sakkiz",
            "yigirma",
            "to'qson",
            "to'qqiz",
            "o'n",
            "o'n yetti",
            "bir"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-22",
        "german": "zwanzig",
        "russian": "двадцать",
        "uzbek": "yigirma",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Zwanzig Minuten später.",
            "russian": "Двадцать минут спустя.",
            "uzbek": "Yigirma daqiqadan so'ng."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "девятнадцать",
            "десять",
            "два",
            "тридцать",
            "сорок",
            "сто",
            "двенадцать"
          ],
          "uzbek": [
            "o'n to'qqiz",
            "o'n",
            "ikki",
            "o'ttiz",
            "qirq",
            "yuz",
            "o'n ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-23",
        "german": "fragen",
        "russian": "спрашивать",
        "uzbek": "so'ramoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Darf ich etwas fragen?",
            "russian": "Можно мне кое-что спросить?",
            "uzbek": "Biror narsa so'rasam maylimi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "отвечать",
            "говорить",
            "молчать",
            "слушать",
            "читать",
            "писать",
            "понимать"
          ],
          "uzbek": [
            "javob bermoq",
            "gapirmoq",
            "jim turmoq",
            "tinglamoq",
            "o'qimoq",
            "yozmoq",
            "tushunmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-24",
        "german": "die Antwort",
        "russian": "ответ",
        "uzbek": "javob",
        "category": "Nomen",
        "examples": [
          {
            "german": "Die Antwort ist richtig.",
            "russian": "Ответ правильный.",
            "uzbek": "Javob to'g'ri."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "вопрос",
            "проблема",
            "задача",
            "текст",
            "слово",
            "буква",
            "ошибка"
          ],
          "uzbek": [
            "savol",
            "muammo",
            "vazifa",
            "matn",
            "so'z",
            "harf",
            "xato"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-25",
        "german": "hören",
        "russian": "слышать / слушать",
        "uzbek": "eshitmoq / tinglamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich höre Musik.",
            "russian": "Я слушаю музыку.",
            "uzbek": "Men musiqa tinglayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "видеть",
            "смотреть",
            "говорить",
            "петь",
            "танцевать",
            "играть",
            "спать"
          ],
          "uzbek": [
            "ko'rmoq",
            "qaramoq",
            "gapirmoq",
            "kuylamoq",
            "raqsga tushmoq",
            "o'ynamoq",
            "uxlamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-26",
        "german": "lesen (er liest)",
        "russian": "читать (он читает)",
        "uzbek": "o'qimoq (u o'qiydi)",
        "category": "Verben",
        "examples": [
          {
            "german": "Er liest ein Buch.",
            "russian": "Он читает книгу.",
            "uzbek": "U kitob o'qiyapti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "писать",
            "рисовать",
            "говорить",
            "слушать",
            "есть",
            "пить",
            "бежать"
          ],
          "uzbek": [
            "yozmoq",
            "chizmoq",
            "gapirmoq",
            "tinglamoq",
            "yemoq",
            "ichmoq",
            "yugurmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-27",
        "german": "machen",
        "russian": "делать",
        "uzbek": "qilmoq / bajarmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Was machst du?",
            "russian": "Что ты делаешь?",
            "uzbek": "Nima qilyapsan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "ничего не делать",
            "спать",
            "лежать",
            "сидеть",
            "стоять",
            "идти",
            "смотреть"
          ],
          "uzbek": [
            "hech narsa qilmaslik",
            "uxlamoq",
            "yotmoq",
            "o'tirmoq",
            "turmoq",
            "yurmoq",
            "qaramoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-28",
        "german": "notieren",
        "russian": "записывать / отмечать",
        "uzbek": "yozib olmoq / qayd qilmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Bitte notieren Sie die Nummer.",
            "russian": "Пожалуйста, запишите номер.",
            "uzbek": "Iltimos, raqamni yozib oling."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "стирать",
            "забывать",
            "говорить",
            "читать",
            "думать",
            "считать",
            "спрашивать"
          ],
          "uzbek": [
            "o'chirmoq",
            "unutmoq",
            "gapirmoq",
            "o'qimoq",
            "o'ylamoq",
            "sanamoq",
            "so'ramoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-29",
        "german": "raten (er rät)",
        "russian": "гадать / советовать (он гадает)",
        "uzbek": "topishmoq / maslahat bermoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Raten Sie mal!",
            "russian": "Угадайте-ка!",
            "uzbek": "Qani topingchi!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "знать",
            "учить",
            "понимать",
            "видеть",
            "слышать",
            "делать",
            "идти"
          ],
          "uzbek": [
            "bilmoq",
            "o'rganmoq",
            "tushunmoq",
            "ko'rmoq",
            "eshitmoq",
            "qilmoq",
            "bormoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-30",
        "german": "sagen",
        "russian": "говорить / сказать",
        "uzbek": "aytmoq / demoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Was sagst du?",
            "russian": "Что ты говоришь?",
            "uzbek": "Nima deyapsan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "молчать",
            "слушать",
            "кричать",
            "петь",
            "писать",
            "читать",
            "думать"
          ],
          "uzbek": [
            "jim turmoq",
            "tinglamoq",
            "baqirmoq",
            "kuylamoq",
            "yozmoq",
            "o'qimoq",
            "o'ylamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-31",
        "german": "sammeln",
        "russian": "собирать / коллекционировать",
        "uzbek": "yig'moq / to'plamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Wir sammeln Ideen.",
            "russian": "Мы собираем идеи.",
            "uzbek": "Biz g'oyalarni yig'yapmiz."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "разбрасывать",
            "терять",
            "искать",
            "находить",
            "покупать",
            "продавать",
            "дарить"
          ],
          "uzbek": [
            "sochmoq",
            "yo'qotmoq",
            "qidirmoq",
            "topmoq",
            "sotib olmoq",
            "sotmoq",
            "sovg'a qilmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-32",
        "german": "schreiben",
        "russian": "писать",
        "uzbek": "yozmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Er schreibt eine E-Mail.",
            "russian": "Он пишет электронное письмо.",
            "uzbek": "U elektron xat yozmoqda."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "читать",
            "стирать",
            "говорить",
            "слушать",
            "смотреть",
            "рисовать",
            "играть"
          ],
          "uzbek": [
            "o'qimoq",
            "o'chirmoq",
            "gapirmoq",
            "tinglamoq",
            "qaramoq",
            "chizmoq",
            "o'ynamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-33",
        "german": "spielen",
        "russian": "играть",
        "uzbek": "o'ynamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Kinder spielen im Garten.",
            "russian": "Дети играют в саду.",
            "uzbek": "Bolalar bog'da o'ynashyapti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "работать",
            "учиться",
            "спать",
            "есть",
            "плакать",
            "сидеть",
            "стоять"
          ],
          "uzbek": [
            "ishlamoq",
            "o'qimoq",
            "uxlamoq",
            "yemoq",
            "yig'lamoq",
            "o'tirmoq",
            "turmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-34",
        "german": "zuordnen",
        "russian": "соотносить / назначать",
        "uzbek": "moslashtirmoq / belgilamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Bitte ordnen Sie die Bilder zu.",
            "russian": "Пожалуйста, соотнесите картинки.",
            "uzbek": "Iltimos, rasmlarni moslashtiring."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "путать",
            "мешать",
            "ломать",
            "строить",
            "рисовать",
            "писать",
            "читать"
          ],
          "uzbek": [
            "adashmoq",
            "aralashtirmoq",
            "sindirmoq",
            "qurmoq",
            "chizmoq",
            "yozmoq",
            "o'qimoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-35",
        "german": "der Partner",
        "russian": "партнер",
        "uzbek": "sherik / hamkor",
        "category": "Nomen",
        "examples": [
          {
            "german": "Arbeiten Sie mit einem Partner.",
            "russian": "Работайте с партнером.",
            "uzbek": "Sherik bilan ishlang."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "враг",
            "учитель",
            "ученик",
            "директор",
            "сосед",
            "друг",
            "гость"
          ],
          "uzbek": [
            "dushman",
            "o'qituvchi",
            "o'quvchi",
            "direktor",
            "qo'shni",
            "do'st",
            "mehmon"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-36",
        "german": "die Partnerin",
        "russian": "партнерша",
        "uzbek": "sherik (ayol)",
        "category": "Nomen",
        "examples": [
          {
            "german": "Suchen Sie eine Partnerin.",
            "russian": "Найдите партнершу.",
            "uzbek": "Sherik toping."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "враг",
            "учительница",
            "ученица",
            "подруга",
            "соседка",
            "мать",
            "сестра"
          ],
          "uzbek": [
            "dushman",
            "o'qituvchi",
            "o'quvchi",
            "dugona",
            "qo'shni",
            "ona",
            "opa-singil"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-37",
        "german": "die Person",
        "russian": "человек / персона",
        "uzbek": "shaxs / kishi",
        "category": "Nomen",
        "examples": [
          {
            "german": "Eine Person fehlt.",
            "russian": "Одного человека не хватает.",
            "uzbek": "Bir kishi yetishmayapti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "животное",
            "вещь",
            "предмет",
            "место",
            "время",
            "день",
            "ночь"
          ],
          "uzbek": [
            "hayvon",
            "narsa",
            "buyum",
            "joy",
            "vaqt",
            "kun",
            "tun"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-38",
        "german": "der Text",
        "russian": "текст",
        "uzbek": "matn",
        "category": "Nomen",
        "examples": [
          {
            "german": "Lesen Sie den Text.",
            "russian": "Прочитайте текст.",
            "uzbek": "Matnni o'qing."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "картинка",
            "видео",
            "аудио",
            "слово",
            "буква",
            "число",
            "цвет"
          ],
          "uzbek": [
            "rasm",
            "video",
            "audio",
            "so'z",
            "harf",
            "son",
            "rang"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-39",
        "german": "das Wort",
        "russian": "слово",
        "uzbek": "so'z",
        "category": "Nomen",
        "examples": [
          {
            "german": "Ich verstehe das Wort nicht.",
            "russian": "Я не понимаю это слово.",
            "uzbek": "Men bu so'zni tushunmayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "предложение",
            "буква",
            "текст",
            "книга",
            "язык",
            "речь",
            "звук"
          ],
          "uzbek": [
            "gap",
            "harf",
            "matn",
            "kitob",
            "til",
            "nutq",
            "tovush"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-40",
        "german": "Entschuldigung, noch einmal, bitte.",
        "russian": "Извините, еще раз, пожалуйста.",
        "uzbek": "Kechirasiz, yana bir marta, iltimos.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Ich habe das nicht gehört. Entschuldigung, noch einmal, bitte.",
            "russian": "Я не расслышал. Извините, еще раз, пожалуйста.",
            "uzbek": "Men eshitmadim. Kechirasiz, yana bir marta, iltimos."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Спасибо, все понятно",
            "До свидания",
            "Привет",
            "Как дела",
            "Мне все равно",
            "Я знаю",
            "Хорошо"
          ],
          "uzbek": [
            "Rahmat, hammasi tushunarli",
            "Xayr",
            "Salom",
            "Ishlar qalay",
            "Baribir menga",
            "Men bilaman",
            "Yaxshi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-41",
        "german": "Wie bitte?",
        "russian": "Простите? / Что вы сказали?",
        "uzbek": "Nima dedingiz? / Kechirasiz?",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Wie bitte? Können Sie das wiederholen?",
            "russian": "Простите? Вы можете повторить?",
            "uzbek": "Nima dedingiz? Qaytarib yubora olasizmi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Да",
            "Нет",
            "Спасибо",
            "Пожалуйста",
            "Привет",
            "Пока",
            "Хорошо"
          ],
          "uzbek": [
            "Ha",
            "Yo'q",
            "Rahmat",
            "Arzimaydi",
            "Salom",
            "Xayr",
            "Yaxshi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-42",
        "german": "Das verstehe ich nicht.",
        "russian": "Я это не понимаю.",
        "uzbek": "Men buni tushunmayapman.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Das Wort ist neu. Das verstehe ich nicht.",
            "russian": "Это слово новое. Я это не понимаю.",
            "uzbek": "Bu so'z yangi. Men buni tushunmayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Я все понимаю",
            "Это легко",
            "Я знаю",
            "Конечно",
            "Да",
            "Нет",
            "Возможно"
          ],
          "uzbek": [
            "Men hammasini tushunyapman",
            "Bu oson",
            "Men bilaman",
            "Albatta",
            "Ha",
            "Yo'q",
            "Balki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-43",
        "german": "Bitte ein bisschen langsamer.",
        "russian": "Пожалуйста, немного помедленнее.",
        "uzbek": "Iltimos, sal sekinroq.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Sie sprechen sehr schnell. Bitte ein bisschen langsamer.",
            "russian": "Вы говорите очень быстро. Пожалуйста, немного помедленнее.",
            "uzbek": "Siz juda tez gapiryapsiz. Iltimos, sal sekinroq."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Быстрее, пожалуйста",
            "Громче, пожалуйста",
            "Тише, пожалуйста",
            "Стоп",
            "Давай",
            "Хорошо",
            "Спасибо"
          ],
          "uzbek": [
            "Tezroq, iltimos",
            "Balandroq, iltimos",
            "Pastrog, iltimos",
            "To'xta",
            "Qani",
            "Yaxshi",
            "Rahmat"
          ]
        },
        "level": "A1"
      }
    ]
  }
];

export const levelsData: LevelData[] = [
  {
    level: 'A1',
    title: 'Anfänger',
    description: 'Grundlegende Wörter des täglichen Lebens',
    color: 'bg-green-500',
    topicStations: [
      {
        id: 'a1-intro-station',
        title: 'Einführung',
        description: 'Die ersten Schritte in Deutsch',
        icon: '👋',
        lernPakete: a1LernPakete
      }
    ],
    lernPakete: a1LernPakete
  },
  {
    level: 'A2',
    title: 'Grundkenntnisse', 
    description: 'Erweiterte Alltagssprache',
    color: 'bg-blue-500',
    topicStations: [],
    lernPakete: []
  },
  {
    level: 'B1',
    title: 'Mittelstufe',
    description: 'Komplexere Themen und Meinungsäußerung', 
    color: 'bg-yellow-500',
    topicStations: [],
    lernPakete: []
  },
  {
    level: 'B2',
    title: 'Selbstständig',
    description: 'Abstrakte Themen und Fachsprache',
    color: 'bg-orange-500',
    topicStations: [],
    lernPakete: []
  },
  {
    level: 'C1',
    title: 'Fortgeschritten',
    description: 'Komplexe Texte und Fachterminologie',
    color: 'bg-red-500', 
    topicStations: [],
    lernPakete: []
  }
];
```

## File: lib/supabase.ts
```
import { createClient } from '@supabase/supabase-js'

// Using defaults if env vars are missing to prevent crash, though functionality will be limited
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})
```

## File: pages/Home.tsx
```
import React, { useState } from 'react';
import BottomTabNavigation from '../components/BottomTabNavigation';
import ProfileCompletionModal from '../components/ProfileCompletionModal';
import { useAuth } from '../contexts/AuthContext';
import { TabName, ProfileData } from '../types';
import HomeTab from '../components/HomeTab';
import IchTab from '../components/IchTab';
import InfoTab from '../components/InfoTab';
import Header from '../components/Header';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabName>('home');
  const { needsProfileCompletion, completeProfile } = useAuth();
  
  const handleTabChange = (tab: TabName) => {
    setActiveTab(tab);
  };

  const handleCompleteProfile = async (profileData: ProfileData) => {
    const { error } = await completeProfile(profileData);
    if (error) {
      throw error;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'ich':
        return <IchTab />;
      case 'info':
        return <InfoTab />;
      case 'home':
      default:
        return <HomeTab />;
    }
  };

  return (
    <>
      <Header />
      <div className="flex flex-col min-h-screen pt-16">
        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {renderTabContent()}
        </div>

        {/* Bottom Navigation */}
        <BottomTabNavigation 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
        />
      </div>

      {/* Profile Completion Modal */}
      <ProfileCompletionModal
        isOpen={needsProfileCompletion}
        onComplete={handleCompleteProfile}
      />
    </>
  );
}
```

## File: pages/ResetPassword.tsx
```
import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  const { updatePassword } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const error = searchParams.get('error')
    const errorDescription = searchParams.get('error_description')
    
    if (error) {
      setMessage(errorDescription || 'Invalid or expired reset link')
    }
  }, [searchParams])

  const validatePasswords = (): boolean => {
    if (!password || !confirmPassword) {
      setMessage('Both password fields are required')
      return false
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long')
      return false
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    if (!validatePasswords()) {
      setLoading(false)
      return
    }

    try {
      const { error } = await updatePassword(password)
      if (error) {
        setMessage(error.message)
      } else {
        setIsSuccess(true)
        setMessage('Password updated successfully!')
        
        // Redirect to home after 3 seconds
        setTimeout(() => {
          navigate('/')
        }, 3000)
      }
    } catch (error) {
      setMessage('An unexpected error occurred')
    }

    setLoading(false)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Password Reset Successful
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Your password has been updated successfully. You will be redirected to the home page shortly.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Reset Your Password
          </h2>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password *
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm New Password *
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          {message && (
            <div className={`text-sm p-3 rounded ${
              isSuccess ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  )
}
```

## File: pages/AuthCallback.tsx
```
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleAuthCallback = async () => {
      const { data, error } = await supabase.auth.getSession()
      
      if (error) {
        console.error('Error during auth callback:', error.message)
      }
      navigate('/')
    }

    handleAuthCallback()
  }, [navigate])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p>Completing authentication...</p>
      </div>
    </div>
  )
}
```

