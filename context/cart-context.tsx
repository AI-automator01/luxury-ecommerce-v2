'use client'

import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CartItem {
  id: string
  slug: string
  name: string
  variant: string   // e.g. "Size: M / Colour: Stone"
  price: number
  image: string
  imageAlt: string
  quantity: number
}

interface CartState {
  items: CartItem[]
  drawerOpen: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; item: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'UPDATE_QTY'; id: string; quantity: number }
  | { type: 'OPEN_DRAWER' }
  | { type: 'CLOSE_DRAWER' }

// ─── Reducer ──────────────────────────────────────────────────────────────────

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.item.id)
      if (existing) {
        return {
          ...state,
          drawerOpen: true,
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return {
        ...state,
        drawerOpen: true,
        items: [...state.items, { ...action.item, quantity: 1 }],
      }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) }
    case 'UPDATE_QTY': {
      if (action.quantity < 1) {
        return { ...state, items: state.items.filter((i) => i.id !== action.id) }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, quantity: action.quantity } : i
        ),
      }
    }
    case 'OPEN_DRAWER':
      return { ...state, drawerOpen: true }
    case 'CLOSE_DRAWER':
      return { ...state, drawerOpen: false }
    default:
      return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface CartContextValue {
  items: CartItem[]
  drawerOpen: boolean
  totalItems: number
  subtotal: number
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQty: (id: string, quantity: number) => void
  openDrawer: () => void
  closeDrawer: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

// Seed with two demo items so the drawer looks populated on first open
const INITIAL_STATE: CartState = {
  drawerOpen: false,
  items: [
    {
      id: 'vrd-ls-001-m-stone',
      slug: 'minimalist-linen-shirt',
      name: 'Minimalist Linen Shirt',
      variant: 'Size: M / Colour: Stone',
      price: 145,
      image: '/images/pdp-01.jpg',
      imageAlt: 'Minimalist Linen Shirt in Stone, folded on white background',
      quantity: 1,
    },
    {
      id: 'vrd-cv-002-sage',
      slug: 'architectural-ceramic-vase',
      name: 'Architectural Ceramic Vase',
      variant: 'Colour: Sage',
      price: 89,
      image: '/images/product-06.jpg',
      imageAlt: 'Architectural Ceramic Vase in Sage glaze',
      quantity: 2,
    },
  ],
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_STATE)

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>) => dispatch({ type: 'ADD_ITEM', item }), [])
  const removeItem = useCallback((id: string) => dispatch({ type: 'REMOVE_ITEM', id }), [])
  const updateQty = useCallback((id: string, quantity: number) => dispatch({ type: 'UPDATE_QTY', id, quantity }), [])
  const openDrawer = useCallback(() => dispatch({ type: 'OPEN_DRAWER' }), [])
  const closeDrawer = useCallback(() => dispatch({ type: 'CLOSE_DRAWER' }), [])

  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0)
  const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items: state.items, drawerOpen: state.drawerOpen, totalItems, subtotal, addItem, removeItem, updateQty, openDrawer, closeDrawer }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
