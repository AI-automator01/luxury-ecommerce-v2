'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Upload,
  X,
  Plus,
  Minus,
  Loader2,
  CheckCircle2,
  AlertCircle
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
}

export default function AddNewProductPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Form states
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [sku, setSku] = useState('')
  const [stockQuantity, setStockQuantity] = useState(0)
  const [images, setImages] = useState<UploadedImage[]>([])

  // RESTORED: Draft & Featured states
  const [isDraft, setIsDraft] = useState(true)
  const [isFeatured, setIsFeatured] = useState(false)

  // UI States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  // --- Functional Supabase Upload Logic ---
  const handleImageUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return

    setIsUploading(true)
    setError(null)

    const newUploadedImages: UploadedImage[] = []

    for (const file of Array.from(files)) {
      try {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
        const filePath = `product-images/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, file)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        newUploadedImages.push({
          id: crypto.randomUUID(),
          url: publicUrl,
          name: file.name,
        })
      } catch (err: any) {
        console.error("Upload error:", err)
        setError(`Upload failed: ${err.message}`)
      }
    }

    setImages((prev) => [...prev, ...newUploadedImages])
    setIsUploading(false)
  }, [])

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(true); }
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(false); }
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    handleImageUpload(e.dataTransfer.files)
  }

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isUploading) return

    setIsSubmitting(true)
    setError(null)

    const mainImageUrl = images[0]?.url || null

    const { error: dbError } = await supabase
      .from('products')
      .insert([
        {
          product_name: productName,
          category: category,
          description: description,
          price: parseFloat(price) || 0,
          sku: sku || null,
          stock_quantity: stockQuantity,
          is_draft: isDraft,        // Mapped here
          is_featured: isFeatured,  // Mapped here
          main_image_url: mainImageUrl
        }
      ])

    if (dbError) {
      setError(dbError.message)
      setIsSubmitting(false)
    } else {
      router.push('/admin/products')
    }
  }

  return (
    <div className="px-8 py-6">
      <div className="mb-8">
        <Link href="/admin/products" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Back to Products
        </Link>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground">Add New Product</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader><CardTitle className="font-serif text-xl">Basic Information</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="productName">Product Name</Label>
                  <Input
                    id="productName"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="e.g., Luxury Veridian Planter"
                    className="font-serif text-lg"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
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
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader><CardTitle className="font-serif text-xl">Pricing & Inventory</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (TTD)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input id="price" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="pl-7" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input id="sku" value={sku} onChange={(e) => setSku(e.target.value.toUpperCase())} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Stock Quantity</Label>
                  <div className="flex items-center gap-3">
                    <Button type="button" variant="outline" size="icon" onClick={() => setStockQuantity(q => Math.max(0, q - 1))}><Minus className="size-4" /></Button>
                    <Input type="number" value={stockQuantity} onChange={(e) => setStockQuantity(parseInt(e.target.value) || 0)} className="w-24 text-center" />
                    <Button type="button" variant="outline" size="icon" onClick={() => setStockQuantity(q => q + 1)}><Plus className="size-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader><CardTitle className="font-serif text-xl">Product Media</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div
                  onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                  className={`relative cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${isDragOver ? 'border-veridian bg-veridian/5' : 'border-border hover:border-veridian/50'
                    } ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={(e) => handleImageUpload(e.target.files)} className="hidden" />
                  {isUploading ? <Loader2 className="mx-auto size-8 animate-spin text-veridian" /> : <Upload className="mx-auto size-8 text-muted-foreground" />}
                  <p className="mt-2 text-sm font-medium">{isUploading ? 'Uploading...' : 'Upload Images'}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {images.map((img) => (
                    <div key={img.id} className="relative aspect-square overflow-hidden rounded-lg border bg-muted group">
                      <Image src={img.url} alt="preview" fill className="object-cover" />
                      <button type="button" onClick={() => removeImage(img.id)} className="absolute right-2 top-2 bg-background/80 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><X className="size-3" /></button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* RESTORED: Visibility & Status Card */}
            <Card className="border-border bg-muted/30 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="font-serif text-xl">Visibility & Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="status" className="text-sm font-medium">Status</Label>
                    <p className="text-xs text-muted-foreground">{isDraft ? 'Product is hidden' : 'Product is visible'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs ${!isDraft ? 'text-veridian' : 'text-muted-foreground'}`}>{isDraft ? 'Draft' : 'Published'}</span>
                    <Switch id="status" checked={!isDraft} onCheckedChange={(checked) => setIsDraft(!checked)} className="data-[state=checked]:bg-veridian" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="featured" className="text-sm font-medium">Featured Product</Label>
                    <p className="text-xs text-muted-foreground">Show on homepage</p>
                  </div>
                  <Switch id="featured" checked={isFeatured} onCheckedChange={setIsFeatured} className="data-[state=checked]:bg-veridian" />
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3">
              {error && <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-3 rounded-md border border-destructive/20"><AlertCircle className="size-4" />{error}</div>}
              <Button type="submit" disabled={isSubmitting || isUploading} className="w-full bg-veridian text-white">
                {isSubmitting ? 'Publishing...' : 'Publish Product'}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}