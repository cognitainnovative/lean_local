type VenueSeed = {
  name: string
  city: string
  country: string
  address: string
}

type TradeShowSeed = {
  name: string
  slug: string
  description: string
  longDescription: string
  startDate: string
  endDate: string
  venue: VenueSeed
  categorySlugs: string[]
  exhibitorSlugs: string[]
  website?: string
  featured: boolean
  ticketPrice?: string
}

export const tradeshows: TradeShowSeed[] = [
  {
    name: 'Bouwbeurs Utrecht 2026',
    slug: 'bouwbeurs-utrecht-2026',
    description:
      'Dé vakbeurs voor de bouw- en installatiesector. Ontmoet leveranciers, ontdek innovaties en doe inspiratie op.',
    longDescription:
      'Bouwbeurs is hét ontmoetingspunt voor professionals in de bouw- en installatiesector. Meer dan 400 exposanten presenteren hun nieuwste producten, diensten en innovaties. Van duurzame bouwmaterialen tot slimme installaties — Bouwbeurs heeft het allemaal.\n\nDeze editie staat in het teken van duurzaamheid en innovatie. Bezoekers kunnen rekenen op inspirerende lezingen, live demonstraties en uitgebreide netwerkmogelijkheden. Of u nu aannemer, installateur, architect of vastgoedontwikkelaar bent — Bouwbeurs biedt waardevolle inzichten voor de hele sector.',
    startDate: '2026-09-15',
    endDate: '2026-09-18',
    venue: {
      name: 'Jaarbeurs Utrecht',
      city: 'Utrecht',
      country: 'Nederland',
      address: 'Jaarbeursplein 6, 3521 AL Utrecht',
    },
    categorySlugs: ['bouw-renovatie', 'installatietechniek', 'duurzaamheid-energie'],
    exhibitorSlugs: ['heijmans-bouw', 'daikin-nederland', 'rockwool', 'legrand'],
    website: 'https://www.bouwbeurs.nl',
    featured: true,
    ticketPrice: '€ 18,50',
  },
  {
    name: 'Installatie Amsterdam 2026',
    slug: 'installatie-amsterdam-2026',
    description:
      'Specialistische vakbeurs voor installateurs, elektriciens en HVAC-professionals.',
    longDescription:
      'Installatie Amsterdam is de vakbeurs voor de gehele installatiebranche. Exposanten presenteren de nieuwste producten en systemen voor elektrotechnische, werktuigkundige en duurzame installaties.\n\nHet programma omvat workshops, demonstraties en keynote-sessies over de laatste trends in installatietechnologie. Meld u aan als professional en ontvang gratis toegang.',
    startDate: '2026-10-07',
    endDate: '2026-10-09',
    venue: {
      name: 'RAI Amsterdam',
      city: 'Amsterdam',
      country: 'Nederland',
      address: 'Europaplein 24, 1078 GZ Amsterdam',
    },
    categorySlugs: ['installatietechniek', 'duurzaamheid-energie'],
    exhibitorSlugs: ['daikin-nederland', 'legrand'],
    website: 'https://www.installatieamsterdam.nl',
    featured: true,
    ticketPrice: 'Gratis voor professionals',
  },
  {
    name: 'Duurzaam Gebouwd Expo 2026',
    slug: 'duurzaam-gebouwd-expo-2026',
    description:
      'De toonaangevende beurs voor duurzaam bouwen, renoveren en energie-efficiëntie.',
    longDescription:
      'Duurzaam Gebouwd Expo brengt de duurzaamste innovaties in de bouwsector samen. Van zonnepanelen tot groene gevels, van warmtepompen tot circulaire bouwmaterialen — alles voor een duurzamere gebouwde omgeving.\n\nHet event combineert een expobeurs met een uitgebreid congresprogramma, met sprekers uit de industrie, wetenschap en overheid. Ideaal voor architecten, bouwers en opdrachtgevers die vooruitlopen op de energietransitie.',
    startDate: '2026-11-19',
    endDate: '2026-11-20',
    venue: {
      name: 'Greenpark Almere',
      city: 'Almere',
      country: 'Nederland',
      address: 'Transistorstraat 31, 1322 CK Almere',
    },
    categorySlugs: ['duurzaamheid-energie', 'bouw-renovatie'],
    exhibitorSlugs: ['sungevity-solar', 'rockwool'],
    website: 'https://www.duurzaamgebouwdexpo.nl',
    featured: false,
    ticketPrice: '€ 25,00',
  },
  {
    name: 'Interieur & Afwerking Vakbeurs 2026',
    slug: 'interieur-afwerking-vakbeurs-2026',
    description:
      'Alles voor de binnenkant van uw bouwproject: vloeren, wanden, plafonds en meer.',
    longDescription:
      'Interieur & Afwerking Vakbeurs is het platform voor iedereen die werkt met wand-, vloer- en plafondafwerking. Van aannemer tot binnenhuisarchitect — deze beurs biedt een breed aanbod van producten en diensten.\n\nMeer dan 200 exposanten presenteren de nieuwste trends in vloerbedekking, stucwerk, schilderwerk en interieurdesign. Bezoek live demonstraties en ontvang professioneel advies van toonaangevende fabrikanten.',
    startDate: '2027-02-11',
    endDate: '2027-02-13',
    venue: {
      name: 'Brabanthallen Den Bosch',
      city: "'s-Hertogenbosch",
      country: 'Nederland',
      address: "Diezekade 2, 5222 AK 's-Hertogenbosch",
    },
    categorySlugs: ['interieur-afwerking'],
    exhibitorSlugs: ['saint-gobain', 'interface-vloeren', 'forbo-flooring'],
    website: 'https://www.interieurenavwerking.nl',
    featured: false,
    ticketPrice: '€ 15,00',
  },
  {
    name: 'Renovatiebeurs Rotterdam 2027',
    slug: 'renovatiebeurs-rotterdam-2027',
    description:
      'Dé beurs voor renovatie, verduurzaming en onderhoud van bestaande bouw.',
    longDescription:
      'Renovatiebeurs Rotterdam richt zich op de enorme renovatieopgave waar Nederland voor staat. Honderdduizenden woningen en gebouwen moeten worden verduurzaamd — en deze beurs brengt alle partijen bij elkaar.\n\nVan isolatietechnieken tot gevelrenovatie, van warmtepompen tot HR-ketels — ontdek alle oplossingen voor bestaande bouw. Naast een expovloer zijn er workshops en een matchmakingprogramma voor opdrachtgevers en aannemers.',
    startDate: '2027-04-22',
    endDate: '2027-04-24',
    venue: {
      name: 'Ahoy Rotterdam',
      city: 'Rotterdam',
      country: 'Nederland',
      address: 'Ahoyweg 10, 3084 BA Rotterdam',
    },
    categorySlugs: ['bouw-renovatie', 'duurzaamheid-energie'],
    exhibitorSlugs: ['heijmans-bouw', 'sungevity-solar', 'rockwool'],
    website: 'https://www.renovatiebeurs.nl',
    featured: false,
    ticketPrice: '€ 20,00',
  },
]
