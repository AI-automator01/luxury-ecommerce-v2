import { redirect } from 'next/navigation'

// /admin redirects to /admin/dashboard as the canonical dashboard route
export default function AdminRootPage() {
  redirect('/admin/dashboard')
}
