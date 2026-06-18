'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// Helper to write to admin audit trail
async function logAdminAction(action: string, entityType: string, entityId: string) {
  try {
    const supabase = await createClient()
    await supabase.from('admin_logs').insert({
      action,
      entity_type: entityType,
      entity_id: entityId
    })
  } catch (err) {
    console.error('[ADMIN LOG ERROR]:', err)
  }
}

// Helper to parse integer safely
function parseIntSafe(val: any, defaultVal: number): number {
  if (val === undefined || val === null || val === '') return defaultVal
  const parsed = parseInt(String(val), 10)
  return isNaN(parsed) ? defaultVal : parsed
}

// -----------------------------------------------------------------
// PRODUCT ACTIONS
// -----------------------------------------------------------------

export async function createProduct(formData: FormData) {
  try {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const brand = formData.get('brand') as string
    const category = formData.get('category') as string
    const description = formData.get('description') as string
    const condition = formData.get('condition') as string || 'Siap Pakai'
    const isFeatured = formData.get('is_featured') === 'true'
    const featuredOrder = parseIntSafe(formData.get('featured_order'), 999)
    const image = formData.get('image') as File | null

    if (!name || !name.trim()) {
      return { success: false, error: 'Nama produk wajib diisi.' }
    }

    const validBrands = ['Komatsu', 'CAT', 'Hitachi', 'Kobelco']
    if (!brand || !validBrands.includes(brand)) {
      return { success: false, error: 'Merek alat berat tidak valid.' }
    }

    const validCategories = ['Excavator', 'Bulldozer', 'Wheel Loader', 'Sparepart Mesin', 'Jasa Overhaul']
    if (!category || !validCategories.includes(category)) {
      return { success: false, error: 'Kategori alat berat tidak valid.' }
    }

    if (!image || image.size === 0) {
      return { success: false, error: 'Gambar produk wajib diunggah.' }
    }

    // Upload image to Storage
    const fileExt = image.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
    const filePath = `products/${fileName}`

    const arrayBuffer = await image.arrayBuffer()
    const fileBuffer = Buffer.from(arrayBuffer)

    const { error: uploadError } = await supabase.storage
      .from('heavy-autotech-assets')
      .upload(filePath, fileBuffer, {
        contentType: image.type,
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError) {
      return { success: false, error: `Gagal mengunggah gambar: ${uploadError.message}` }
    }

    const { data: { publicUrl } } = supabase.storage.from('heavy-autotech-assets').getPublicUrl(filePath)
    if (!publicUrl) {
      return { success: false, error: 'Gagal mendapatkan URL publik gambar.' }
    }

    // Insert into public.products
    const { data: insertedData, error: insertError } = await supabase
      .from('products')
      .insert({
        name,
        brand,
        category,
        description,
        image_url: publicUrl,
        condition,
        is_featured: isFeatured,
        featured_order: featuredOrder,
        is_deleted: false,
        updated_at: new Date().toISOString()
      })
      .select('id')
      .single()

    if (insertError) {
      return { success: false, error: `Gagal menyimpan data produk: ${insertError.message}` }
    }

    if (insertedData?.id) {
      await logAdminAction('CREATE_PRODUCT', 'product', insertedData.id)
    }

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

export async function updateProduct(id: string, formData: FormData) {
  try {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const brand = formData.get('brand') as string
    const category = formData.get('category') as string
    const description = formData.get('description') as string
    const condition = formData.get('condition') as string || 'Siap Pakai'
    const isFeatured = formData.get('is_featured') === 'true'
    const featuredOrder = parseIntSafe(formData.get('featured_order'), 999)
    const image = formData.get('image') as File | null

    if (!id) {
      return { success: false, error: 'ID produk tidak valid.' }
    }
    if (!name || !name.trim()) {
      return { success: false, error: 'Nama produk wajib diisi.' }
    }

    const validBrands = ['Komatsu', 'CAT', 'Hitachi', 'Kobelco']
    if (!brand || !validBrands.includes(brand)) {
      return { success: false, error: 'Merek alat berat tidak valid.' }
    }

    const validCategories = ['Excavator', 'Bulldozer', 'Wheel Loader', 'Sparepart Mesin', 'Jasa Overhaul']
    if (!category || !validCategories.includes(category)) {
      return { success: false, error: 'Kategori alat berat tidak valid.' }
    }

    // Get current product details
    const { data: oldProduct } = await supabase
      .from('products')
      .select('image_url')
      .eq('id', id)
      .single()

    let finalImageUrl = oldProduct?.image_url || null
    let oldImageToDelete: string | null = null

    if (image && image.size > 0) {
      const fileExt = image.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
      const filePath = `products/${fileName}`

      const arrayBuffer = await image.arrayBuffer()
      const fileBuffer = Buffer.from(arrayBuffer)

      const { error: uploadError } = await supabase.storage
        .from('heavy-autotech-assets')
        .upload(filePath, fileBuffer, {
          contentType: image.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        return { success: false, error: `Gagal mengunggah gambar baru: ${uploadError.message}` }
      }

      const { data: { publicUrl } } = supabase.storage.from('heavy-autotech-assets').getPublicUrl(filePath)
      if (!publicUrl) {
        return { success: false, error: 'Gagal mendapatkan URL publik gambar baru.' }
      }

      oldImageToDelete = oldProduct?.image_url || null
      finalImageUrl = publicUrl
    }

    // Update public.products
    const { error: updateError } = await supabase
      .from('products')
      .update({
        name,
        brand,
        category,
        description,
        image_url: finalImageUrl,
        condition,
        is_featured: isFeatured,
        featured_order: featuredOrder,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (updateError) {
      return { success: false, error: `Gagal memperbarui data produk: ${updateError.message}` }
    }

    // Storage cleanup of old image if replacement was successful
    if (oldImageToDelete) {
      const storagePrefix = 'heavy-autotech-assets/products/'
      const index = oldImageToDelete.indexOf(storagePrefix)
      if (index !== -1) {
        const relativePath = 'products/' + oldImageToDelete.substring(index + storagePrefix.length)
        await supabase.storage.from('heavy-autotech-assets').remove([relativePath])
      }
    }

    await logAdminAction('UPDATE_PRODUCT', 'product', id)

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

export async function deleteProduct(id: string) {
  try {
    const supabase = await createClient()

    // Soft delete product
    const { error: deleteError } = await supabase
      .from('products')
      .update({
        is_deleted: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (deleteError) {
      return { success: false, error: `Gagal menghapus produk: ${deleteError.message}` }
    }

    await logAdminAction('SOFT_DELETE_PRODUCT', 'product', id)

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

// -----------------------------------------------------------------
// TESTIMONIAL ACTIONS (FULL CRUD)
// -----------------------------------------------------------------

export async function createTestimonial(formData: FormData) {
  try {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const company = formData.get('company') as string
    const role = formData.get('role') as string
    const quote = formData.get('quote') as string

    if (!name || !name.trim()) return { success: false, error: 'Nama pelanggan wajib diisi.' }
    if (!company || !company.trim()) return { success: false, error: 'Perusahaan wajib diisi.' }
    if (!role || !role.trim()) return { success: false, error: 'Jabatan wajib diisi.' }
    if (!quote || !quote.trim()) return { success: false, error: 'Isi testimoni wajib diisi.' }

    const { data: insertedData, error } = await supabase
      .from('testimonials')
      .insert({
        name,
        company,
        role,
        quote,
        is_deleted: false,
        updated_at: new Date().toISOString()
      })
      .select('id')
      .single()

    if (error) {
      return { success: false, error: `Gagal menyimpan testimoni: ${error.message}` }
    }

    if (insertedData?.id) {
      await logAdminAction('CREATE_TESTIMONIAL', 'testimonial', insertedData.id)
    }

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

export async function updateTestimonial(id: string, formData: FormData) {
  try {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const company = formData.get('company') as string
    const role = formData.get('role') as string
    const quote = formData.get('quote') as string

    if (!id) return { success: false, error: 'ID tidak valid.' }
    if (!name || !name.trim()) return { success: false, error: 'Nama pelanggan wajib diisi.' }
    if (!company || !company.trim()) return { success: false, error: 'Perusahaan wajib diisi.' }
    if (!role || !role.trim()) return { success: false, error: 'Jabatan wajib diisi.' }
    if (!quote || !quote.trim()) return { success: false, error: 'Isi testimoni wajib diisi.' }

    const { error } = await supabase
      .from('testimonials')
      .update({
        name,
        company,
        role,
        quote,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (error) {
      return { success: false, error: `Gagal memperbarui testimoni: ${error.message}` }
    }

    await logAdminAction('UPDATE_TESTIMONIAL', 'testimonial', id)

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

export async function deleteTestimonial(id: string) {
  try {
    const supabase = await createClient()

    const { error } = await supabase
      .from('testimonials')
      .update({
        is_deleted: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (error) {
      return { success: false, error: `Gagal menghapus testimoni: ${error.message}` }
    }

    await logAdminAction('SOFT_DELETE_TESTIMONIAL', 'testimonial', id)

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

// -----------------------------------------------------------------
// COMPLETED CASE (SHOWCASE) ACTIONS (FULL CRUD)
// -----------------------------------------------------------------

export async function createCompletedCase(formData: FormData) {
  try {
    const supabase = await createClient()

    const title = formData.get('title') as string
    const category = formData.get('category') as string
    const description = formData.get('description') as string
    const stats = formData.get('stats') as string
    const image = formData.get('image') as File | null

    if (!title || !title.trim()) return { success: false, error: 'Judul proyek wajib diisi.' }
    if (!category || !category.trim()) return { success: false, error: 'Kategori wajib diisi.' }
    if (!description || !description.trim()) return { success: false, error: 'Deskripsi wajib diisi.' }
    if (!stats || !stats.trim()) return { success: false, error: 'Spesifikasi/Durasi wajib diisi.' }
    if (!image || image.size === 0) return { success: false, error: 'Gambar proyek wajib diunggah.' }

    // Upload to showcases/
    const fileExt = image.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
    const filePath = `showcases/${fileName}`

    const arrayBuffer = await image.arrayBuffer()
    const fileBuffer = Buffer.from(arrayBuffer)

    const { error: uploadError } = await supabase.storage
      .from('heavy-autotech-assets')
      .upload(filePath, fileBuffer, {
        contentType: image.type,
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError) {
      return { success: false, error: `Gagal mengunggah gambar proyek: ${uploadError.message}` }
    }

    const { data: { publicUrl } } = supabase.storage.from('heavy-autotech-assets').getPublicUrl(filePath)
    if (!publicUrl) {
      return { success: false, error: 'Gagal mendapatkan URL gambar proyek.' }
    }

    const { data: insertedData, error: insertError } = await supabase
      .from('completed_cases')
      .insert({
        title,
        category,
        description,
        stats,
        image_url: publicUrl,
        is_deleted: false,
        updated_at: new Date().toISOString()
      })
      .select('id')
      .single()

    if (insertError) {
      return { success: false, error: `Gagal menyimpan data proyek: ${insertError.message}` }
    }

    if (insertedData?.id) {
      await logAdminAction('CREATE_SHOWCASE', 'completed_case', insertedData.id)
    }

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

export async function updateCompletedCase(id: string, formData: FormData) {
  try {
    const supabase = await createClient()

    const title = formData.get('title') as string
    const category = formData.get('category') as string
    const description = formData.get('description') as string
    const stats = formData.get('stats') as string
    const image = formData.get('image') as File | null

    if (!id) return { success: false, error: 'ID tidak valid.' }
    if (!title || !title.trim()) return { success: false, error: 'Judul proyek wajib diisi.' }
    if (!category || !category.trim()) return { success: false, error: 'Kategori wajib diisi.' }
    if (!description || !description.trim()) return { success: false, error: 'Deskripsi wajib diisi.' }
    if (!stats || !stats.trim()) return { success: false, error: 'Spesifikasi/Durasi wajib diisi.' }

    // Get current showcase details
    const { data: oldShowcase } = await supabase
      .from('completed_cases')
      .select('image_url')
      .eq('id', id)
      .single()

    let finalImageUrl = oldShowcase?.image_url || null
    let oldImageToDelete: string | null = null

    if (image && image.size > 0) {
      const fileExt = image.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
      const filePath = `showcases/${fileName}`

      const arrayBuffer = await image.arrayBuffer()
      const fileBuffer = Buffer.from(arrayBuffer)

      const { error: uploadError } = await supabase.storage
        .from('heavy-autotech-assets')
        .upload(filePath, fileBuffer, {
          contentType: image.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        return { success: false, error: `Gagal mengunggah gambar proyek baru: ${uploadError.message}` }
      }

      const { data: { publicUrl } } = supabase.storage.from('heavy-autotech-assets').getPublicUrl(filePath)
      if (!publicUrl) {
        return { success: false, error: 'Gagal mendapatkan URL gambar proyek baru.' }
      }

      oldImageToDelete = oldShowcase?.image_url || null
      finalImageUrl = publicUrl
    }

    const { error: updateError } = await supabase
      .from('completed_cases')
      .update({
        title,
        category,
        description,
        stats,
        image_url: finalImageUrl,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (updateError) {
      return { success: false, error: `Gagal memperbarui data proyek: ${updateError.message}` }
    }

    // Storage cleanup of old showcase image if replacement was successful
    if (oldImageToDelete) {
      const storagePrefix = 'heavy-autotech-assets/showcases/'
      const index = oldImageToDelete.indexOf(storagePrefix)
      if (index !== -1) {
        const relativePath = 'showcases/' + oldImageToDelete.substring(index + storagePrefix.length)
        await supabase.storage.from('heavy-autotech-assets').remove([relativePath])
      }
    }

    await logAdminAction('UPDATE_SHOWCASE', 'completed_case', id)

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}

export async function deleteCompletedCase(id: string) {
  try {
    const supabase = await createClient()

    const { error } = await supabase
      .from('completed_cases')
      .update({
        is_deleted: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (error) {
      return { success: false, error: `Gagal menghapus data proyek: ${error.message}` }
    }

    await logAdminAction('SOFT_DELETE_SHOWCASE', 'completed_case', id)

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Terjadi kesalahan internal server.' }
  }
}
