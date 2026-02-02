'use client'
import { useEffect } from 'react'
import { supabase } from '@/supabase'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    async function redirectUser() {
      const { data: { user } } = await supabase.auth.getUser()

      if (user) {
        router.replace('/dashboard')
      } else {
        router.replace('/login')
      }
    }

    redirectUser()
  }, [])

  return (
    <div className="h-screen flex items-center justify-center">
      <p>Checking login...</p>
    </div>
  )
}
