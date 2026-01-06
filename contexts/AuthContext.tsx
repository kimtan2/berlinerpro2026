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