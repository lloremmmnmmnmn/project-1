export type FuelType = 'Electric' | 'Gasoline' | 'Diesel' | 'Pneumatic' | 'Manual'
export type Availability = 'In Stock' | 'Made to Order' | 'Limited'
export type Accent = 'orange' | 'blue' | 'safety'
export type IconKey =
  | 'grinder'
  | 'scarifier'
  | 'saw'
  | 'drill'
  | 'shotblast'
  | 'polisher'
  | 'roller'
  | 'trowel'
  | 'tool'
  | 'loader'
  | 'accessory'
  | 'part'

export interface CategoryDef {
  slug: string
  name: string
  shortName: string
  description: string
  longDescription: string
  icon: IconKey
  applications: string[]
}

export interface BrandLine {
  id: string
  name: string
  tagline: string
  description: string
  accent: 'orange' | 'blue' | 'safety'
  tier: string
}

export interface ProductSpecs {
  power: string
  weight: string
  engineType: string
  workingWidth: string
  fuelType: FuelType
  availability: Availability
}

export interface Product {
  id: string
  slug: string
  name: string
  model: string
  category: string
  brand: string
  icon: IconKey
  tagline: string
  description: string
  specs: ProductSpecs
  applications: string[]
  advantages: string[]
  accessories: string[]
  relatedIds: string[]
  featured?: boolean
  popular?: boolean
  isNew?: boolean
  warranty: string
  accent: 'orange' | 'blue' | 'safety'
}
