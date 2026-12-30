/**
 * MOCK DATA — manufacturers.
 * Website URLs and distributor names are placeholders for development and have not
 * been verified; the backend will own the authoritative list.
 */
import type { Manufacturer } from '../../types'

function manufacturer(
  input: Omit<Manufacturer, 'sources' | 'isActive' | 'logoUrl'> & { logoUrl?: string | null },
): Manufacturer {
  return {
    ...input,
    logoUrl: input.logoUrl ?? null,
    isActive: true,
    sources: [
      {
        id: `${input.id}-website`,
        manufacturerId: input.id,
        kind: 'official_website',
        url: input.officialWebsiteUrl,
        description: 'Official Israeli website (mock source)',
      },
    ],
  }
}

export const mockManufacturers: Manufacturer[] = [
  manufacturer({
    id: 'mazda',
    slug: 'mazda',
    name: { en: 'Mazda', he: 'מאזדה' },
    countryOfOrigin: 'JP',
    officialWebsiteUrl: 'https://www.mazda.co.il',
    distributor: { name: { en: 'David Lubinski', he: 'דוד לובינסקי' } },
    brandColor: '#9b1c2e',
    adapterId: 'mazda-il',
  }),
  manufacturer({
    id: 'toyota',
    slug: 'toyota',
    name: { en: 'Toyota', he: 'טויוטה' },
    countryOfOrigin: 'JP',
    officialWebsiteUrl: 'https://www.toyota.co.il',
    distributor: { name: { en: 'Union Motors', he: 'יוניון מוטורס' } },
    brandColor: '#c8102e',
    adapterId: 'toyota-il',
  }),
  manufacturer({
    id: 'hyundai',
    slug: 'hyundai',
    name: { en: 'Hyundai', he: 'יונדאי' },
    countryOfOrigin: 'KR',
    officialWebsiteUrl: 'https://www.hyundaimotors.co.il',
    distributor: { name: { en: 'Colmobil', he: 'כלמוביל' } },
    brandColor: '#002c5f',
    adapterId: 'hyundai-il',
  }),
  manufacturer({
    id: 'kia',
    slug: 'kia',
    name: { en: 'Kia', he: 'קיה' },
    countryOfOrigin: 'KR',
    officialWebsiteUrl: 'https://www.kia-israel.co.il',
    distributor: { name: { en: 'Talcar', he: 'טלכר' } },
    brandColor: '#05141f',
    adapterId: 'kia-il',
  }),
  manufacturer({
    id: 'skoda',
    slug: 'skoda',
    name: { en: 'Škoda', he: 'סקודה' },
    countryOfOrigin: 'CZ',
    officialWebsiteUrl: 'https://www.skoda.co.il',
    distributor: { name: { en: 'Champion Motors', he: 'שמפיון מוטורס' } },
    brandColor: '#0e3a2f',
    adapterId: 'skoda-il',
  }),
  manufacturer({
    id: 'volkswagen',
    slug: 'volkswagen',
    name: { en: 'Volkswagen', he: 'פולקסווגן' },
    countryOfOrigin: 'DE',
    officialWebsiteUrl: 'https://www.volkswagen.co.il',
    distributor: { name: { en: 'Champion Motors', he: 'שמפיון מוטורס' } },
    brandColor: '#001e50',
    adapterId: 'volkswagen-il',
  }),
  manufacturer({
    id: 'byd',
    slug: 'byd',
    name: { en: 'BYD', he: 'BYD' },
    countryOfOrigin: 'CN',
    officialWebsiteUrl: 'https://www.byd.co.il',
    distributor: null,
    brandColor: '#3b4652',
    adapterId: 'byd-il',
  }),
  manufacturer({
    id: 'mg',
    slug: 'mg',
    name: { en: 'MG', he: "אם ג'י" },
    countryOfOrigin: 'CN',
    officialWebsiteUrl: 'https://www.mgmotor.co.il',
    distributor: null,
    brandColor: '#a0141e',
    adapterId: 'mg-il',
  }),
]
