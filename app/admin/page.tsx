import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AdminDashboardClient from './admin-dashboard-client'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  // 1. Periksa sesi user aktif di server
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // 2. Ambil data produk aktif dari database
  let products: any[] = []
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_deleted', false)
      .order('created_at', { ascending: false })

    if (!error && data) {
      products = data
    } else if (error) {
      console.error('Error fetching products:', error.message)
    }
  } catch (err) {
    console.error('Unexpected error fetching products:', err)
  }

  // 3. Ambil data testimoni aktif dari database
  let testimonials: any[] = []
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_deleted', false)
      .order('created_at', { ascending: false })

    if (!error && data) {
      testimonials = data
    } else if (error) {
      console.error('Error fetching testimonials:', error.message)
    }
  } catch (err) {
    console.error('Unexpected error fetching testimonials:', err)
  }

  // 4. Ambil data dokumentasi proyek aktif dari database
  let completedCases: any[] = []
  try {
    const { data, error } = await supabase
      .from('completed_cases')
      .select('*')
      .eq('is_deleted', false)
      .order('created_at', { ascending: false })

    if (!error && data) {
      completedCases = data
    } else if (error) {
      console.error('Error fetching completed cases:', error.message)
    }
  } catch (err) {
    console.error('Unexpected error fetching completed cases:', err)
  }

  return (
    <AdminDashboardClient
      initialProducts={products}
      initialTestimonials={testimonials}
      initialCompletedCases={completedCases}
      userEmail={user.email || 'admin@heavyautotech.com'}
    />
  )
}
