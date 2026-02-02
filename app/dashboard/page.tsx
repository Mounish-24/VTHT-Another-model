'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const router = useRouter()
  const [student, setStudent] = useState<any>(null)

  // ✅ LOGOUT FUNCTION (must be here)
  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  useEffect(() => {
    async function loadStudent() {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      const { data } = await supabase
        .from('STUDENTS_DETAILS')
        .select('*')
        .eq('EMAIL', user.email)
        .single()

      if (!data) {
        alert('No student record found')
        await supabase.auth.signOut()
        router.push('/login')
      } else {
        setStudent(data)
      }
    }

    loadStudent()
  }, [])

  if (!student) return <p className="p-8">Loading...</p>

  return (
    <div className="p-8">
      {/* ✅ LOGOUT BUTTON */}
      <button
        onClick={handleLogout}
        className="mb-6 px-4 py-2 bg-red-600 text-white rounded"
      >
        Logout
      </button>

      <h1 className="text-2xl font-bold">Welcome {student.NAME}</h1>
      <p>VH No: {student.VH_NO}</p>
      <p>Register No: {student.REG_NO}</p>
      <p>Department: {student.DEPARTMENT}</p>
      <p>Email: {student.EMAIL}</p>
    </div>
  )
}
