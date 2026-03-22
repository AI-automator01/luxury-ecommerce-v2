'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import {
  ArrowLeft,
  Upload,
  X,
  Plus,
  Minus,
  Loader2,
  CheckCircle2,
} from 'lucide-react'

import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CATEGORIES = ['Apparel', 'Home', 'Furniture', 'Lighting', 'Accessories', 'Art', 'Textiles', 'Landscaping']

interface UploadedImage {
  id: string
  url: string
  name: string
  isExisting?: boolean
  file?: File
}

export default function EditProductPage() {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [loadingProduct, setLoadingProduct] = useState(true)
  const [notFound, setNotFound] = useState(false)

  // Form fields
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [sku, setSku] = useState('')
  const [stockQuantity, setStockQuantity] = useState(0)
  const [isDraft, setIsDraft] = useState(true)
  const [isFeatured, setIsFeatured] = useState(false)
  const [images, setImages] = useState<UploadedImage[]>([])
  const [oldImageUrl, setOldImageUrl] = useState<string | null>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  // Fetch existing product
  useEffect(() => {
    if (!id) return
    const fetchProduct = async () => {
      setLoadingProduct(true)
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (error || !data) {
        setNotFound(true)
      } else {
        setProductName(data.product_name ?? '')
        const rawCat: string = data.category ?? ''
        const normCat = CATEGORIES.find(
          (c) => c.toLowerCase() === rawCat.toLowerCase()
        ) ?? rawCat
        setCategory(normCat)
        setDescription(data.description ?? '')
        setPrice(data.price != null ? String(data.price) : '')
        setSku(data.sku ?? '')
        setStockQuantity(data.stock_quantity ?? 0)
        setIsDraft(data.is_draft ?? true)
        setIsFeatured(data.is_featured ?? false)
        if (data.main_image_url) {
          setOldImageUrl(data.main_image_url)
          setImages([{
            id: 'existing-main',
            url: data.main_image_url,
            name: 'Current image',
            isExisting: true,
          }])
        }
      }
      setLoadingProduct(false)
    }
    fetchProduct()
  }, [id])

  const handleImageUpload = useCallback((files: FileList | null) => {
    if (!files) return
    const newImages: UploadedImage[] = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      name: file.name,
      isExisting: false,
      file: file,
    }))

    // Replace current image with new upload
    setImages((prev) => {
      prev.forEach(img => { if (!img.isExisting) URL.revokeObjectURL(img.url) })
      return [...newImages]
    })
  }, [])

  const removeImage = useCallback((imageId: string) => {
    setImages((prev) => {
      const imageToRemove = prev.find((img) => img.id === imageId)
      if (imageToRemove && !imageToRemove.isExisting) {
        URL.revokeObjectURL(imageToRemove.url)
      }
      return prev.filter((img) => img.id !== imageId)
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSaveError(null)

    try {
      let mainImageUrl = images[0]?.url ?? null
      const isNewUpload = images[0] && !images[0].isExisting && images[0].file

      if (isNewUpload && images[0].file) {
        const file = images[0].file
        const fileExt = file.name.split('.').pop()
        const fileName = `${id}-${crypto.randomUUID()}.${fileExt}`
        const filePath = `${fileName}`

        // 1. Upload new file
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, file)

        if (uploadError) throw uploadError

        const { data: urlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        mainImageUrl = urlData.publicUrl

        // 2. Cleanup old storage file
        if (oldImageUrl) {
          const oldPath = oldImageUrl.split('/').pop()
          if (oldPath) {
            await supabase.storage.from('product-images').remove([oldPath])
          }
        }
      }

      // 3. Update Database row
      const { error: dbError } = await supabase
        .from('products')
        .update({
          product_name: productName,
          category: category,
          description: description,
          price: parseFloat(price) || 0,
          sku: sku || null,
          stock_quantity: stockQuantity,
          is_draft: isDraft,
          is_featured: isFeatured,
          main_image_url: mainImageUrl,
        })
        .eq('id', id)

      if (dbError) throw dbError

      setSaveSuccess(true)
      setTimeout(() => router.push('/admin/products'), 1200)

    } catch (err: any) {
      console.error("Save failed:", err)
      setSaveError(err.message || 'An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loadingProduct) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-2 text-muted-foreground">
        <Loader2 className="size-8 animate-spin text-veridian" />
        <p className="font-serif">Loading product...</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-serif text-2xl font-medium text-foreground">Product Not Found</h2>
        <Button asChild variant="outline">
          <Link href="/admin/products">
            <ArrowLeft className="size-4" />
            Back to Products
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="px-8 py-6">
      <div className="mb-8">
        <Link
          href="/admin/products"
          className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Products
        </Link>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground">Edit Product</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="productName">Product Name</Label>
                  <Input
                    id="productName"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="min-h-32"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Pricing & Inventory</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (TTD)</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={sku}
                      onChange={(e) => setSku(e.target.value.toUpperCase())}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Product Media</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={(e) => { e.preventDefault(); setIsDragOver(false); handleImageUpload(e.dataTransfer.files) }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${isDragOver ? 'border-veridian bg-veridian/5' : 'border-border hover:border-veridian/50'}`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e.target.files)}
                    className="hidden"
                  />
                  <Upload className="mx-auto size-8 text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">Upload Image</p>
                </div>
                {images.map((image) => (
                  <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg border">
                    <Image src={image.url} alt={image.name} fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(image.id)}
                      className="absolute right-2 top-2 rounded-full bg-background/80 p-1"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3">
              {saveError && <p className="text-sm text-destructive">{saveError}</p>}
              <Button type="submit" disabled={isSubmitting || saveSuccess} className="bg-veridian">
                {saveSuccess ? 'Saved!' : isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}