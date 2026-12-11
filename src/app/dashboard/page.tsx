"use client"

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null)

  useEffect(() => {
    if (status === 'authenticated') {
      fetch('/api/auth/me')
        .then(res => res.json())
        .then(data => setVerifiedEmail(data.email))
    }
  }, [session, status])

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <a href="/" className="text-blue-600 hover:underline">เข้าสู่ระบบ</a>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ดสมาชิก</h1>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">ข้อมูลที่ยืนยันจาก Google:</h2>
          <div className="space-y-2">
            <p><strong>อีเมล:</strong> {verifiedEmail || session.user?.email}</p>
            <p><strong>ชื่อ:</strong> {session.user?.name}</p>
            {session.user?.image && (
              <p>
                <strong>รูปโปรไฟล์:</strong>
                <img src={session.user.image} alt="Profile" className="w-12 h-12 rounded-full mt-2 block" />
              </p>
            )}
          </div>
        </div>
        <div className="text-center text-sm text-gray-500">
          ข้อมูลนี้มาจาก Google OAuth โดยตรง (verified email)
        </div>
      </div>
    </div>
  )
}
