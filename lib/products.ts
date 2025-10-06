export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Notebook Dell Inspiron",
    description: "Notebook com processador Intel Core i7, 16GB RAM, SSD 512GB",
    price: 3499.99,
    category: "Eletrônicos",
    image: "/modern-laptop-workspace.png",
  },
  {
    id: "2",
    name: "Mouse Logitech MX Master",
    description: "Mouse ergonômico sem fio com precisão avançada",
    price: 349.9,
    category: "Periféricos",
    image: "/computer-mouse.png",
  },
  {
    id: "3",
    name: "Teclado Mecânico RGB",
    description: "Teclado mecânico com iluminação RGB personalizável",
    price: 459.0,
    category: "Periféricos",
    image: "/mechanical-keyboard.png",
  },
  {
    id: "4",
    name: 'Monitor LG UltraWide 29"',
    description: "Monitor ultrawide 29 polegadas, resolução Full HD",
    price: 1299.99,
    category: "Eletrônicos",
    image: "/ultrawide-monitor-setup.png",
  },
  {
    id: "5",
    name: "Headset HyperX Cloud",
    description: "Headset gamer com som surround 7.1 e microfone removível",
    price: 599.0,
    category: "Áudio",
    image: "/gaming-headset.png",
  },
]

const STORAGE_KEY = "products_data"

export function getProducts(): Product[] {
  if (typeof window === "undefined") return DEFAULT_PRODUCTS

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS))
    return DEFAULT_PRODUCTS
  }
  return JSON.parse(stored)
}

export function saveProducts(products: Product[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function addProduct(product: Omit<Product, "id">): Product {
  const products = getProducts()
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
  }
  products.push(newProduct)
  saveProducts(products)
  return newProduct
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return null

  products[index] = { ...products[index], ...updates }
  saveProducts(products)
  return products[index]
}

export function deleteProduct(id: string): boolean {
  const products = getProducts()
  const filtered = products.filter((p) => p.id !== id)
  if (filtered.length === products.length) return false

  saveProducts(filtered)
  return true
}
