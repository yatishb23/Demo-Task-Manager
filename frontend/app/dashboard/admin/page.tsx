"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import api from "@/utils/axiosInstance"
import type { User } from "@/utils/types"
import Navbar from "@/components/Navbar"

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const router = useRouter()

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users")
      setUsers(res.data)
    } catch (error) {
      console.error("Failed to fetch users", error)
      router.push("/auth/login")
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("role")
    if (!token || role !== "admin") {
      router.push("/auth/login")
    } else {
      fetchUsers()
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="p-4 sm:p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>

          <div className="bg-card border border-border shadow-md rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="text-2xl font-semibold">Registered Users</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border">
                <thead className="bg-secondary">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase tracking-wider"
                    >
                      Name
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase tracking-wider"
                    >
                      Email
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase tracking-wider"
                    >
                      Role
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-secondary transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{u.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{u.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{u.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
