export type Lang = 'nl' | 'en'

type TranslationSet = {
  nav: {
    allFairs: string
    upcoming: string
    exhibitors: string
  }
  home: {
    heroEyebrow: string
    heroTitle: string
    heroSubtitle: string
    viewAll: string
    upcomingBtn: string
    browseByCategory: string
    featuredShows: string
    allShowsLink: string
    statShows: string
    statShowsLabel: string
    statExhibitors: string
    statExhibitorsLabel: string
    statSectors: string
    statSectorsLabel: string
  }
  listing: {
    title: string
    found: (n: number) => string
    inCategory: (name: string) => string
    upcomingFilter: string
    categories: string
    allCategories: string
    time: string
    allFairs: string
    upcoming: string
    noResults: string
    showAll: string
  }
  card: {
    featured: string
    upcoming: string
  }
  detail: {
    back: string
    upcoming: string
    exhibitors: (n: number) => string
    booth: (num: string) => string
    website: string
    practicalInfo: string
    date: string
    location: string
    ticketPrice: string
    officialWebsite: string
  }
  footer: {
    tagline: string
  }
  exhibitor: {
    back: string
    products: (n: number) => string
    noProducts: string
    website: string
    telephone: string
    booth: string
    country: string
    companyInfo: string
    viewWebsite: string
    profile: string
  }
}

export const translations: Record<Lang, TranslationSet> = {
  nl: {
    nav: {
      allFairs: 'Alle beurzen',
      upcoming: 'Aankomend',
      exhibitors: 'Exposanten',
    },
    home: {
      heroEyebrow: '🏗️ Vakbeurzen Nederland',
      heroTitle: 'Alle vakbeurzen voor\nde bouwsector op één plek',
      heroSubtitle:
        'Ontdek aankomende beurzen, vind exposanten en blijf op de hoogte van de nieuwste innovaties in bouw, installatie en duurzaamheid.',
      viewAll: 'Alle beurzen bekijken',
      upcomingBtn: 'Aankomende beurzen',
      browseByCategory: 'Blader op categorie',
      featuredShows: 'Uitgelichte beurzen',
      allShowsLink: 'Alle beurzen →',
      statShows: '5',
      statShowsLabel: 'Vakbeurzen',
      statExhibitors: '8',
      statExhibitorsLabel: 'Exposanten',
      statSectors: '4',
      statSectorsLabel: 'Sectoren',
    },
    listing: {
      title: 'Alle vakbeurzen',
      found: (n) => `${n} beurs${n !== 1 ? 'en' : ''} gevonden`,
      inCategory: (name) => ` in ${name}`,
      upcomingFilter: ' · aankomend',
      categories: 'Categorieën',
      allCategories: 'Alle categorieën',
      time: 'Tijdstip',
      allFairs: 'Alle beurzen',
      upcoming: 'Aankomend',
      noResults: 'Geen beurzen gevonden voor deze filters.',
      showAll: 'Alle beurzen tonen',
    },
    card: {
      featured: 'Uitgelicht',
      upcoming: 'Aankomend',
    },
    detail: {
      back: '← Terug naar alle beurzen',
      upcoming: 'Aankomend',
      exhibitors: (n) => `Exposanten (${n})`,
      booth: (num) => `Stand ${num}`,
      website: 'Website →',
      practicalInfo: 'Praktische informatie',
      date: 'Datum',
      location: 'Locatie',
      ticketPrice: 'Toegangsprijs',
      officialWebsite: 'Bezoek officiële website',
    },
    footer: {
      tagline: 'Dé gids voor vakbeurzen in de bouwsector.',
    },
    exhibitor: {
      back: '← Terug naar beurzen',
      products: (n) => `Producten (${n})`,
      noProducts: 'Geen producten beschikbaar',
      website: 'Website',
      telephone: 'Telefoon',
      booth: 'Standnummer',
      country: 'Land / Regio',
      companyInfo: 'Bedrijfsinformatie',
      viewWebsite: 'Bezoek website',
      profile: 'Bekijk profiel →',
    },
  },
  en: {
    nav: {
      allFairs: 'All trade fairs',
      upcoming: 'Upcoming',
      exhibitors: 'Exhibitors',
    },
    home: {
      heroEyebrow: '🏗️ Dutch Trade Fairs',
      heroTitle: 'All trade fairs for\nthe construction sector in one place',
      heroSubtitle:
        'Discover upcoming trade fairs, find exhibitors and stay up to date with the latest innovations in construction, installation and sustainability.',
      viewAll: 'View all trade fairs',
      upcomingBtn: 'Upcoming trade fairs',
      browseByCategory: 'Browse by category',
      featuredShows: 'Featured trade fairs',
      allShowsLink: 'All trade fairs →',
      statShows: '5',
      statShowsLabel: 'Trade Fairs',
      statExhibitors: '8',
      statExhibitorsLabel: 'Exhibitors',
      statSectors: '4',
      statSectorsLabel: 'Sectors',
    },
    listing: {
      title: 'All trade fairs',
      found: (n) => `${n} trade fair${n !== 1 ? 's' : ''} found`,
      inCategory: (name) => ` in ${name}`,
      upcomingFilter: ' · upcoming',
      categories: 'Categories',
      allCategories: 'All categories',
      time: 'Time',
      allFairs: 'All trade fairs',
      upcoming: 'Upcoming',
      noResults: 'No trade fairs found for these filters.',
      showAll: 'Show all trade fairs',
    },
    card: {
      featured: 'Featured',
      upcoming: 'Upcoming',
    },
    detail: {
      back: '← Back to all trade fairs',
      upcoming: 'Upcoming',
      exhibitors: (n) => `Exhibitors (${n})`,
      booth: (num) => `Booth ${num}`,
      website: 'Website →',
      practicalInfo: 'Practical information',
      date: 'Date',
      location: 'Location',
      ticketPrice: 'Ticket price',
      officialWebsite: 'Visit official website',
    },
    footer: {
      tagline: 'The guide for trade fairs in the construction sector.',
    },
    exhibitor: {
      back: '← Back to trade fairs',
      products: (n) => `Products (${n})`,
      noProducts: 'No products available',
      website: 'Website',
      telephone: 'Phone',
      booth: 'Booth number',
      country: 'Country / Region',
      companyInfo: 'Company information',
      viewWebsite: 'Visit website',
      profile: 'View profile →',
    },
  },
}
