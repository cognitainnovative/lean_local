type CategorySeed = {
  name: string
  slug: string
  description: string
  icon: string
}

export const categories: CategorySeed[] = [
  {
    name: 'Bouw & Renovatie',
    slug: 'bouw-renovatie',
    description: 'Nieuwbouw, renovatie, onderhoud en bouwmaterialen',
    icon: '🏗️',
  },
  {
    name: 'Installatietechniek',
    slug: 'installatietechniek',
    description: 'Elektra, loodgieterij, HVAC en klimaatsystemen',
    icon: '⚡',
  },
  {
    name: 'Interieur & Afwerking',
    slug: 'interieur-afwerking',
    description: 'Vloeren, wanden, plafonds en interieurontwerp',
    icon: '🏠',
  },
  {
    name: 'Duurzaamheid & Energie',
    slug: 'duurzaamheid-energie',
    description: 'Zonnepanelen, isolatie, groene energie en duurzaam bouwen',
    icon: '♻️',
  },
]
