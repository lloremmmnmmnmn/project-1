import type { Product } from '@/data/types'

export function parseKw(power: string): number | null {
  const match = power.match(/(\d+(\.\d+)?)\s*kW/i)
  return match ? parseFloat(match[1]) : null
}

export function parseKg(weight: string): number | null {
  const match = weight.match(/(\d[\d,]*)\s*kg/i)
  return match ? parseFloat(match[1].replace(/,/g, '')) : null
}

export type PowerClass = 'Compact' | 'Professional' | 'Industrial' | 'Other'
export type WeightClass = 'Portable' | 'Mid-Size' | 'Heavy' | 'Other'

export function getPowerClass(product: Product): PowerClass {
  const kw = parseKw(product.specs.power)
  if (kw === null) return 'Other'
  if (kw < 5) return 'Compact'
  if (kw <= 20) return 'Professional'
  return 'Industrial'
}

export function getWeightClass(product: Product): WeightClass {
  const kg = parseKg(product.specs.weight)
  if (kg === null) return 'Other'
  if (kg < 100) return 'Portable'
  if (kg <= 1000) return 'Mid-Size'
  return 'Heavy'
}

export const powerClasses: PowerClass[] = ['Compact', 'Professional', 'Industrial']
export const weightClasses: WeightClass[] = ['Portable', 'Mid-Size', 'Heavy']
