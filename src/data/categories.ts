import type { CategoryDef } from './types'

export const categories: CategoryDef[] = [
  {
    slug: 'floor-grinding',
    name: 'Floor Grinding Machines',
    shortName: 'Floor Grinders',
    description: 'Precision diamond grinding for concrete floors, from coarse prep to mirror finish.',
    longDescription:
      'Our floor grinding platforms remove coatings, level slabs, and open concrete pores with planetary and single-disc rotation systems engineered for dust-controlled, professional finishing at scale.',
    icon: 'grinder',
    applications: ['Warehouse floors', 'Coating removal', 'Concrete leveling', 'Epoxy preparation'],
  },
  {
    slug: 'scarifiers',
    name: 'Concrete Scarifiers',
    shortName: 'Scarifiers',
    description: 'Aggressive milling drums that strip coatings and texture concrete in a single pass.',
    longDescription:
      'Scarifying drums fitted with tungsten-carbide flails remove thick coatings, laitance, and imperfections quickly — ideal for aggressive surface texturing ahead of resurfacing work.',
    icon: 'scarifier',
    applications: ['Coating removal', 'Surface texturing', 'Crack repair prep', 'Anti-slip profiling'],
  },
  {
    slug: 'asphalt-cutters',
    name: 'Asphalt Cutters',
    shortName: 'Asphalt Cutters',
    description: 'High-torque saws engineered for clean, precise cuts through asphalt and composite pavement.',
    longDescription:
      'Built for road crews, our cutting systems deliver dead-straight joints and controlled depth across asphalt, green concrete, and composite surfaces with minimal vibration.',
    icon: 'saw',
    applications: ['Road repair', 'Utility trenching', 'Joint sawing', 'Pavement demolition'],
  },
  {
    slug: 'core-drilling',
    name: 'Concrete Core Drilling Machines',
    shortName: 'Core Drills',
    description: 'Rig-mounted and handheld drills for precision coring through reinforced concrete.',
    longDescription:
      'Water-cooled diamond coring systems built for accuracy under load — engineered stands and anti-vibration handles keep every bore true, even in heavily reinforced structures.',
    icon: 'drill',
    applications: ['Plumbing penetrations', 'HVAC routing', 'Structural sampling', 'Anchor installation'],
  },
  {
    slug: 'surface-preparation',
    name: 'Surface Preparation Machines',
    shortName: 'Surface Prep',
    description: 'Shot blasting and milling systems that profile substrates for maximum coating adhesion.',
    longDescription:
      'Centrifugal shot blasting throws abrasive at the surface at high velocity, etching a mechanical profile that outperforms grinding for coating and overlay adhesion.',
    icon: 'shotblast',
    applications: ['Coating adhesion profiling', 'Parking structures', 'Bridge decks', 'Rubber removal'],
  },
  {
    slug: 'polishing',
    name: 'Polishing Machines',
    shortName: 'Polishers',
    description: 'Multi-stage resin and metal bond systems for architectural concrete polishing.',
    longDescription:
      'Progressive grit trains and integrated dust extraction deliver gloss-level polished concrete for retail, hospitality, and industrial showroom floors.',
    icon: 'polisher',
    applications: ['Polished concrete floors', 'Terrazzo restoration', 'Decorative finishes', 'Densifier application'],
  },
  {
    slug: 'road-construction',
    name: 'Road Construction Equipment',
    shortName: 'Road Equipment',
    description: 'Compaction and paving support machinery engineered for infrastructure-grade output.',
    longDescription:
      'From tandem rollers to profiling rigs, this line supports every phase of road building with consistent compaction density and precise grade control.',
    icon: 'roller',
    applications: ['Asphalt compaction', 'Sub-base preparation', 'Highway resurfacing', 'Municipal roadwork'],
  },
  {
    slug: 'concrete-finishing',
    name: 'Concrete Finishing Equipment',
    shortName: 'Finishing Equipment',
    description: 'Power trowels and screeds engineered for a flawless, level slab every time.',
    longDescription:
      'Ride-on and walk-behind trowels paired with vibratory screeds give finishing crews the control to hit flatness tolerances on the largest slab pours.',
    icon: 'trowel',
    applications: ['Slab finishing', 'Industrial floor pours', 'Tilt-up panels', 'Screed leveling'],
  },
  {
    slug: 'industrial-tools',
    name: 'Industrial Tools',
    shortName: 'Industrial Tools',
    description: 'Precision handheld and portable tools engineered for daily jobsite demands.',
    longDescription:
      'A curated line of cutting, drilling, and measuring tools built to the same tolerances as our heavy machinery, sized for the hand.',
    icon: 'tool',
    applications: ['Site preparation', 'Precision measurement', 'Rebar work', 'General fabrication'],
  },
  {
    slug: 'heavy-machinery',
    name: 'Heavy Machinery',
    shortName: 'Heavy Machinery',
    description: 'Load-rated platforms and demolition equipment for the most demanding job sites.',
    longDescription:
      'Engineered for continuous-duty operation, our heavy machinery line brings the same design language and precision engineering to large-scale demolition and material handling.',
    icon: 'loader',
    applications: ['Demolition', 'Material handling', 'Site clearing', 'Structural removal'],
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    shortName: 'Accessories',
    description: 'Diamond tooling, dust management, and workflow accessories engineered to spec.',
    longDescription:
      'Every accessory is matched to its machine platform through rigorous compatibility testing, so performance never suffers at the interface.',
    icon: 'accessory',
    applications: ['Dust extraction', 'Diamond tooling', 'Transport & storage', 'Workflow optimization'],
  },
  {
    slug: 'spare-parts',
    name: 'Spare Parts',
    shortName: 'Spare Parts',
    description: 'Genuine components engineered to original tolerances for lifetime performance.',
    longDescription:
      'OEM spare parts, from drive belts to planetary heads, keep your fleet running at factory specification for the life of the machine.',
    icon: 'part',
    applications: ['Preventive maintenance', 'Fleet servicing', 'Rebuild kits', 'Wear-part replacement'],
  },
]

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}
