'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Upload,
  Trash2,
  TrendingUp,
  DollarSign,
  Eye,
  ShoppingBag,
  Package,
  Search,
} from 'lucide-react'
import { Area, AreaChart, XAxis, YAxis } from 'recharts'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'

/* -------------------------------------------------------------------------- */
/*                                 Mock Data                                  */
/* -------------------------------------------------------------------------- */

const salesData = [
  { month: 'Jan', sales: 24500 },
  { month: 'Feb', sales: 31200 },
  { month: 'Mar', sales: 28900 },
  { month: 'Apr', sales: 42100 },
  { month: 'May', sales: 38600 },
  { month: 'Jun', sales: 51200 },
  { month: 'Jul', sales: 47800 },
  { month: 'Aug', sales: 55400 },
]

const chartConfig = {
  sales: { label: 'Sales', color: '#006341' },
} satisfies ChartConfig

interface MediaItem {
  id: string
  url: string
  name: string
  dimensions: string
  size: string
}

const initialMediaItems: MediaItem[] = [
  { id: 'm1', url: '/placeholder.svg?height=200&width=200', name: 'linen-shirt-1.jpg', dimensions: '1200 x 1600', size: '245 KB' },
  { id: 'm2', url: '/placeholder.svg?height=200&width=200', name: 'ceramic-vase.jpg', dimensions: '800 x 800', size: '182 KB' },
  { id: 'm3', url: '/placeholder.svg?height=200&width=200', name: 'cotton-throw.jpg', dimensions: '1600 x 1200', size: '312 KB' },
  { id: 'm4', url: '/placeholder.svg?height=200&width=200', name: 'walnut-table.jpg', dimensions: '1200 x 900', size: '278 KB' },
  { id: 'm5', url: '/placeholder.svg?height=200&width=200', name: 'wool-cardigan.jpg', dimensions: '1000 x 1400', size: '198 KB' },
  { id: 'm6', url: '/placeholder.svg?height=200&width=200', name: 'desk-lamp.jpg', dimensions: '800 x 1000', size: '156 KB' },
  { id: 'm7', url: '/placeholder.svg?height=200&width=200', name: 'stoneware-set.jpg', dimensions: '1200 x 800', size: '223 KB' },
  { id: 'm8', url: '/placeholder.svg?height=200&width=200', name: 'cashmere-scarf.jpg', dimensions: '900 x 1200', size: '167 KB' },
]

interface TopProduct {
  id: string
  name: string
  thumbnail: string
  salesVolume: number
  stock: number
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock'
}

const topProducts: TopProduct[] = [
  { id: 'tp1', name: 'Minimalist Linen Shirt', thumbnail: '/placeholder.svg?height=48&width=48', salesVolume: 342, stock: 45, stockStatus: 'In Stock' },
  { id: 'tp2', name: 'Walnut Side Table', thumbnail: '/placeholder.svg?height=48&width=48', salesVolume: 189, stock: 8, stockStatus: 'Low Stock' },
  { id: 'tp3', name: 'Merino Wool Cardigan', thumbnail: '/placeholder.svg?height=48&width=48', salesVolume: 156, stock: 32, stockStatus: 'In Stock' },
  { id: 'tp4', name: 'Handcrafted Ceramic Vase', thumbnail: '/placeholder.svg?height=48&width=48', salesVolume: 134, stock: 0, stockStatus: 'Out of Stock' },
  { id: 'tp5', name: 'Japanese Stoneware Set', thumbnail: '/placeholder.svg?height=48&width=48', salesVolume: 98, stock: 24, stockStatus: 'In Stock' },
]

/* -------------------------------------------------------------------------- */
/*                              Stats Cards Data                              */
/* -------------------------------------------------------------------------- */

const statsCards = [
  { title: 'Total Sales', value: 'TTD 319,700', change: '+12.5%', icon: DollarSign, positive: true },
  { title: 'Active Orders', value: '47', change: '+8 today', icon: ShoppingBag, positive: true },
  { title: 'Total Products', value: '124', change: '8 draft', icon: Package, positive: null },
  { title: 'Store Visits', value: '12,847', change: '+23.1%', icon: Eye, positive: true },
]

/* -------------------------------------------------------------------------- */
/*                                   Page                                     */
/* -------------------------------------------------------------------------- */

export default function AdminDashboardPage() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(initialMediaItems)
  const [mediaSearch, setMediaSearch] = useState('')

  const filteredMedia = mediaItems.filter((item) =>
    item.name.toLowerCase().includes(mediaSearch.toLowerCase())
  )

  const handleDeleteMedia = (id: string) => {
    setMediaItems((prev) => prev.filter((m) => m.id !== id))
  }

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-TT', { style: 'currency', currency: 'TTD', minimumFractionDigits: 0 }).format(value)

  return (
    <div className="px-8 py-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Business overview and key metrics
        </p>
      </div>

      {/* Stats Cards Row */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="border-border/50 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="mt-2 font-serif text-2xl font-semibold tracking-tight">{stat.value}</p>
                    <p className={`mt-1 text-xs ${stat.positive === true ? 'text-veridian' : stat.positive === false ? 'text-destructive' : 'text-muted-foreground'}`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className="rounded-md bg-veridian/10 p-2">
                    <Icon className="size-5 text-veridian" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Sales Chart & Best Sellers Row */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Sales Over Time Chart */}
        <Card className="border-border/50 shadow-sm lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-serif text-lg">Sales Over Time</CardTitle>
                <CardDescription>Monthly revenue trend</CardDescription>
              </div>
              <div className="flex items-center gap-1 text-sm text-veridian">
                <TrendingUp className="size-4" />
                <span>+18.2%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#006341" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#006341" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent formatter={(v) => formatCurrency(v as number)} />} />
                <Area type="monotone" dataKey="sales" stroke="#006341" strokeWidth={2} fill="url(#salesGradient)" />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Best Sellers */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="font-serif text-lg">Best Sellers</CardTitle>
            <CardDescription>Top 5 products by volume</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center gap-3">
                <span className="w-5 text-sm text-muted-foreground">{index + 1}.</span>
                <div className="relative size-10 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                  <Image src={product.thumbnail} alt={product.name} fill className="object-cover" sizes="40px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-sm font-medium">{product.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{product.salesVolume} sold</span>
                    <Badge
                      variant="secondary"
                      className={`text-[10px] px-1.5 py-0 ${
                        product.stockStatus === 'In Stock'
                          ? 'bg-veridian/10 text-veridian'
                          : product.stockStatus === 'Low Stock'
                          ? 'bg-amber-500/10 text-amber-600'
                          : 'bg-destructive/10 text-destructive'
                      }`}
                    >
                      {product.stockStatus}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Media Library */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="font-serif text-lg">Media Library</CardTitle>
              <CardDescription>{filteredMedia.length} files</CardDescription>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search media..."
                  value={mediaSearch}
                  onChange={(e) => setMediaSearch(e.target.value)}
                  className="w-full pl-9 sm:w-64"
                />
              </div>
              <Button className="bg-veridian text-veridian-foreground hover:bg-veridian/90">
                <Upload className="size-4" />
                Bulk Upload
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredMedia.length === 0 ? (
            <div className="flex h-48 items-center justify-center text-muted-foreground">
              No media files found.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredMedia.map((item) => (
                <div key={item.id} className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src={item.url}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-black/60 p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon-sm" className="size-7 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white">
                            <Trash2 className="size-3.5" />
                            <span className="sr-only">Delete {item.name}</span>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle className="font-serif">Delete Media</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete &quot;{item.name}&quot;? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteMedia(item.id)} className="bg-destructive text-white hover:bg-destructive/90">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                    <div className="text-white">
                      <p className="truncate text-xs font-medium">{item.name}</p>
                      <p className="mt-0.5 text-[10px] text-white/70">{item.dimensions} · {item.size}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
