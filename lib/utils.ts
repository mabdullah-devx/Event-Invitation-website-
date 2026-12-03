import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatTime(seconds: number) {
  const days = Math.floor(seconds / (24 * 60 * 60))
  const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60))
  const minutes = Math.floor((seconds % (60 * 60)) / 60)
  const secs = Math.floor(seconds % 60)
  return { days, hours, minutes, seconds: secs }
}

export const EVENT_DATE = new Date('2026-12-12T12:00:00+05:00')
export const WALIMA_DATE = new Date('2026-12-13T13:00:00+05:00')

export const WEDDING_DETAILS = {
  groom: 'Muhammad Mustafa',
  bride: 'Salma Ihsan',
  family: ['Muhammad Mustafa', 'Shad Amir', 'Rifat Nawaz', 'Late M. Anwar'],
  contacts: [
    { name: 'Malik Hanif Ullah', phone: '03319799606', display: '0331-9799606', e164: '+923319799606' },
    { name: 'Malik Kalim Ullah', phone: '03329393973', display: '0332-9393973', e164: '+923329393973' },
  ],
  barat: {
    title: 'Barat Ceremony',
    dateLabel: 'Saturday, 12 December 2026',
    timeLabel: '12:00 PM · Lunch at 1:00 PM',
    venue: 'Blessings Marquee, Thanda Pani, Lehtarar Road, Islamabad',
    mapsUrl: 'https://www.google.com/maps/search/Blessings+Marquee+Thanda+Pani+Lehtrar+Road+Islamabad',
  },
  walima: {
    title: 'Walima Ceremony',
    dateLabel: 'Sunday, 13 December 2026',
    timeLabel: '1:00 PM Onwards',
    venue: 'Malik Guesthouse Urbashi, Gurguri, Tehsil BD Shah, Karak',
    mapsUrl: 'https://www.google.com/maps/search/Gurguri+Tehsil+Banda+Daud+Shah+Karak',
  },
}
