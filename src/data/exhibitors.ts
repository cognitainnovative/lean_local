type ExhibitorSeed = {
  name: string
  slug: string
  description: string
  website?: string
  categorySlugs: string[]
  boothNumber?: string
}

export const exhibitors: ExhibitorSeed[] = [
  {
    name: 'Heijmans Bouw',
    slug: 'heijmans-bouw',
    description: 'Toonaangevende aannemer in woningbouw, utiliteitsbouw en infrastructuur.',
    website: 'https://www.heijmans.nl',
    categorySlugs: ['bouw-renovatie'],
    boothNumber: 'A12',
  },
  {
    name: 'Daikin Nederland',
    slug: 'daikin-nederland',
    description: 'Wereldleider in airconditioningsystemen, luchtbehandeling en koeling.',
    website: 'https://www.daikin.nl',
    categorySlugs: ['installatietechniek', 'duurzaamheid-energie'],
    boothNumber: 'B05',
  },
  {
    name: 'Saint-Gobain Building Glass',
    slug: 'saint-gobain',
    description: 'Hoogwaardige beglazing en bouwoplossingen voor renovatie en nieuwbouw.',
    website: 'https://www.saint-gobain.nl',
    categorySlugs: ['bouw-renovatie', 'interieur-afwerking'],
    boothNumber: 'C08',
  },
  {
    name: 'Sungevity Solar',
    slug: 'sungevity-solar',
    description: 'Toonaangevende leverancier van zonne-energieoplossingen voor woningen en bedrijven.',
    website: 'https://www.sungevity.nl',
    categorySlugs: ['duurzaamheid-energie'],
    boothNumber: 'D03',
  },
  {
    name: 'Interface Vloeren',
    slug: 'interface-vloeren',
    description: 'Duurzame modulaire vloerbedekking voor commerciële en residentiële omgevingen.',
    website: 'https://www.interface.com',
    categorySlugs: ['interieur-afwerking'],
    boothNumber: 'E14',
  },
  {
    name: 'Rockwool Benelux',
    slug: 'rockwool',
    description: 'Steenwol isolatieproducten voor energie-efficiënt en brandveilig bouwen.',
    website: 'https://www.rockwool.com',
    categorySlugs: ['bouw-renovatie', 'duurzaamheid-energie'],
    boothNumber: 'F07',
  },
  {
    name: 'Legrand Nederland',
    slug: 'legrand',
    description: 'Elektrische installaties en digitale infrastructuur voor gebouwen.',
    website: 'https://www.legrand.nl',
    categorySlugs: ['installatietechniek'],
    boothNumber: 'G11',
  },
  {
    name: 'Forbo Flooring',
    slug: 'forbo-flooring',
    description: 'Professionele vloerafwerkingen, marmoleum en tapijttegels voor elk project.',
    website: 'https://www.forbo.com',
    categorySlugs: ['interieur-afwerking'],
    boothNumber: 'H02',
  },
]
