export type Category = {
  id: number
  name: string
  slug: string
  description: string
  icon: string
}

export type Venue = {
  id: number
  name: string
  city: string
  country: string
  address: string
}

export type Exhibitor = {
  id: number
  name: string
  slug: string
  description: string
  website?: string
  logoUrl?: string
  categoryIds: number[]
  boothNumber?: string
}

export type TradeShow = {
  id: number
  name: string
  slug: string
  description: string
  longDescription: string
  startDate: string
  endDate: string
  venue: Venue
  categoryIds: number[]
  exhibitorIds: number[]
  website?: string
  featured: boolean
  ticketPrice?: string
}

export type SearchFilters = {
  query?: string
  categoryId?: number
  upcoming?: boolean
}

export type ProductWithPhoto = {
  id: number
  title: string
  description: string
  photoUrl?: string
}

export type ExhibitorDetail = {
  id: number
  name: string
  slug: string
  description: string
  website?: string
  logoUrl?: string
  categoryIds: number[]
  boothNumber?: string
  telephone?: string
  countryRegion?: string
  products: ProductWithPhoto[]
}
