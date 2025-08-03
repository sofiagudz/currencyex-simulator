"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

type User = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
}

type AuthProviderProps = {
  children: React.ReactNode
}

type AuthProviderState = {
  user: User | null
  isAuthenticated: boolean
  signIn: (email: string, password: string) => Promise<boolean>
  signUp: (userData: Omit<User, "id"> & { password: string }) => Promise<boolean>
  signOut: () => void
  isLoading: boolean
}

const initialState: AuthProviderState = {
  user: null,
  isAuthenticated: false,
  signIn: async () => false,
  signUp: async () => false,
  signOut: () => null,
  isLoading: true,
}

const AuthProviderContext = createContext<AuthProviderState>(initialState)

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already authenticated
    const savedUser = localStorage.getItem("user")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (savedUser && isAuth === "true") {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const signIn = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would be an API call
    if (email && password) {
      const mockUser: User = {
        id: "1",
        firstName: "John",
        lastName: "Doe",
        email: email,
        phone: "+1 (555) 123-4567",
      }

      setUser(mockUser)
      localStorage.setItem("user", JSON.stringify(mockUser))
      localStorage.setItem("isAuthenticated", "true")
      return true
    }

    return false
  }

  const signUp = async (userData: Omit<User, "id"> & { password: string }): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock registration - in real app, this would be an API call
    if (userData.email && userData.password) {
      const newUser: User = {
        id: Date.now().toString(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
      }

      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))
      localStorage.setItem("isAuthenticated", "true")
      return true
    }

    return false
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem("user")
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userProfile")
    localStorage.removeItem("userPreferences")
    localStorage.removeItem("profilePhoto")
    window.location.href = "/"
  }

  const value = {
    user,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    isLoading,
  }

  return <AuthProviderContext.Provider value={value}>{children}</AuthProviderContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthProviderContext)

  if (context === undefined) throw new Error("useAuth must be used within an AuthProvider")

  return context
}
