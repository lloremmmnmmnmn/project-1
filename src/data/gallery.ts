import type { Accent, IconKey } from './types'

export interface GalleryItem {
  id: string
  title: string
  location: string
  category: string
  icon: IconKey
  accent: Accent
  kind: 'photo' | 'video' | 'before-after'
  span?: 'tall' | 'wide' | 'normal'
}

export const galleryItems: GalleryItem[] = [
  { id: 'g1', title: 'Distribution Center Floor Grind', location: 'Rotterdam, NL', category: 'Floor Grinding', icon: 'grinder', accent: 'orange', kind: 'before-after', span: 'wide' },
  { id: 'g2', title: 'Highway 40 Resurfacing', location: 'Lyon, FR', category: 'Road Construction', icon: 'roller', accent: 'blue', kind: 'photo', span: 'tall' },
  { id: 'g3', title: 'Parking Structure Deck Prep', location: 'Hamburg, DE', category: 'Surface Preparation', icon: 'shotblast', accent: 'blue', kind: 'photo' },
  { id: 'g4', title: 'Showroom Polished Concrete', location: 'Milan, IT', category: 'Polishing', icon: 'polisher', accent: 'orange', kind: 'before-after' },
  { id: 'g5', title: 'Utility Trench Sawing', location: 'Kraków, PL', category: 'Asphalt Cutters', icon: 'saw', accent: 'safety', kind: 'photo' },
  { id: 'g6', title: 'Tilt-Up Panel Finishing', location: 'Warsaw, PL', category: 'Concrete Finishing', icon: 'trowel', accent: 'orange', kind: 'video', span: 'wide' },
  { id: 'g7', title: 'Bridge Deck Core Sampling', location: 'Antwerp, BE', category: 'Core Drilling', icon: 'drill', accent: 'blue', kind: 'photo' },
  { id: 'g8', title: 'Demolition — Former Textile Mill', location: 'Manchester, UK', category: 'Heavy Machinery', icon: 'loader', accent: 'blue', kind: 'photo', span: 'tall' },
  { id: 'g9', title: 'Coating Removal — Cold Storage', location: 'Gdańsk, PL', category: 'Scarifiers', icon: 'scarifier', accent: 'safety', kind: 'before-after' },
  { id: 'g10', title: 'Municipal Road Sub-Base', location: 'Brno, CZ', category: 'Road Construction', icon: 'roller', accent: 'blue', kind: 'photo' },
  { id: 'g11', title: 'Retail Fit-Out Edge Polish', location: 'Vienna, AT', category: 'Polishing', icon: 'polisher', accent: 'orange', kind: 'photo' },
  { id: 'g12', title: 'Fleet Servicing Day', location: 'Obsidian Service Center — Lille, FR', category: 'Spare Parts', icon: 'part', accent: 'safety', kind: 'video' },
]
