export type Portrait = { src: string; thumb?: string; alt: string };
type Venue = { name: string; address: string; mapUrl: string };

export const wedding = {
  groom: {
    name: 'Akshit Dani',
    grandparents: 'Shanta Devi and Shanti Lal Ji Dani',
    parents: 'Sudha and Anil Ji Dani'
  },
  bride: {
    name: 'Khushi Nagori',
    grandparents: 'Puran Devi and Late Shri Babu Lal Ji Nagori',
    parents: 'Chanda and Sunil Ji Nagori'
  },
  hashtag: '#Akshitfoundhiskhushi',
  // Place approved images in static/photos and add { src: '/photos/file.webp', alt: '…' }.
  photos: [
    {
      src: '/photos/entrance.webp',
      thumb: '/photos/entrance-thumb.webp',
      alt: 'Khushi and Akshit holding hands under white floral arches and sparklers'
    },
    {
      src: '/photos/lakeside.webp',
      thumb: '/photos/lakeside-thumb.webp',
      alt: 'Khushi and Akshit in white, smiling by the lake'
    },
    {
      src: '/photos/under-the-tree.webp',
      thumb: '/photos/under-the-tree-thumb.webp',
      alt: 'Khushi and Akshit smiling at each other under a tree with a bouquet of white flowers'
    },
    {
      src: '/photos/evening-terrace.webp',
      thumb: '/photos/evening-terrace-thumb.webp',
      alt: 'Khushi and Akshit standing together on a terrace with city lights behind them'
    },
    {
      src: '/photos/flower-lined-walk.webp',
      thumb: '/photos/flower-lined-walk-thumb.webp',
      alt: 'Khushi and Akshit walking hand in hand beneath pink and white flowers'
    }
  ] as Portrait[],
  crest: '/photos/peacocks.webp',
  venue: {
    name: 'Rupis Resort',
    address: 'Araji 4/1 & 5/8, Adjoining Airport, Dabok, Udaipur, Rajasthan 313022',
    mapUrl: 'https://share.google/1dZx8yuMZP0HpJ7mI'
  } as Venue | null,
  colors: {
    burgundy: '#490d20',
    night: '#250711',
    wine: '#711632',
    gold: '#c6a15b',
    champagne: '#f6d79c',
    ivory: '#fff5e6',
    blush: '#dda9a5'
  },
  timeZone: 'Asia/Kolkata',
  days: [
    {
      date: '2027-01-25',
      events: [
        { name: 'Haldi Carnival', time: '09:00', art: 0 },
        { name: 'Maayra – Bride Side', time: '13:00', art: 1 },
        { name: 'Maayra – Groom Side', time: '14:00', art: 2 },
        { name: 'Sangeet', time: '18:00', art: 3 }
      ]
    },
    {
      date: '2027-01-26',
      events: [
        { name: 'Var Nikaasi', time: '09:00', art: 4 },
        { name: 'Barat Swagat', time: '10:15', art: 5 },
        { name: 'Phere', time: '13:00', art: 6 },
        { name: 'Reception', time: '18:00', art: 7 }
      ]
    }
  ],
  attire: [
    {
      title: 'Sunshine yellows',
      palette: ['Lemon', 'Yellow', 'Marigold', 'Saffron', 'Gold'],
      note: 'Yellow kurtas, floral sarees or mirror-work lehengas for a morning of Haldi.'
    },
    {
      title: 'Festive silks',
      palette: ['Blush', 'Rose', 'Coral', 'Gold', 'Ivory'],
      note: 'A bandhani saree, silk lehenga or embroidered kurta in shades of pink.'
    },
    {
      title: 'Festive brocades',
      palette: ['Emerald', 'Teal', 'Rani', 'Gold', 'Ivory'],
      note: 'Jewel-toned lehengas, brocade kurtas or a bandhgala with gold accents.'
    },
    {
      title: 'Evening glamour',
      palette: ['Navy', 'Sapphire', 'Silver', 'Lilac', 'Gold'],
      note: 'Sequinned lehengas, flowing gowns or a tailored Indo-western suit for dancing.'
    },
    {
      title: 'Royal pastels',
      palette: ['Peach', 'Apricot', 'Coral', 'Ivory', 'Gold'],
      note: 'A peach achkan, embroidered kurta or light lehenga for the procession.'
    },
    {
      title: 'Festive pastels',
      palette: ['Sage', 'Pista', 'Ivory', 'Blush', 'Gold'],
      note: 'A soft silk saree, an organza lehenga or a kurta with a Nehru jacket.'
    },
    {
      title: 'Traditional Indian attire',
      palette: ['Maroon', 'Gold', 'Ivory', 'Emerald', 'Rose'],
      note: 'Silk sarees, lehengas, dhotis and kurtas in your favourite traditional style.'
    },
    {
      title: 'Royal evening wear',
      palette: ['Wine', 'Plum', 'Gold', 'Black', 'Rose'],
      note: 'A velvet bandhgala, an embellished saree or an embroidered evening gown.'
    }
  ]
};

export const swatches: Record<string, string> = {
  Lemon: '#f7e67d',
  Yellow: '#ffce23',
  Marigold: '#f6a020',
  Saffron: '#ee7512',
  Gold: '#d1a14a',
  Blush: '#f6c2b6',
  Rose: '#cd7485',
  Coral: '#e86254',
  Ivory: '#fff9ea',
  Emerald: '#276853',
  Teal: '#168283',
  Rani: '#bf135b',
  Navy: '#222c50',
  Sapphire: '#3651a0',
  Silver: '#bfc0ce',
  Lilac: '#b79cca',
  Peach: '#f5b799',
  Apricot: '#eb8d55',
  Sage: '#8d9d76',
  Pista: '#c2cb80',
  Maroon: '#832339',
  Wine: '#63132b',
  Plum: '#672d53',
  Black: '#282228'
};
export const first = wedding.groom.name.split(' ')[0];
export const second = wedding.bride.name.split(' ')[0];
export const couple = first + ' & ' + second;

export function dateLabel(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
}
export const month = dateLabel(wedding.days[0].date, { month: 'long', year: 'numeric' });
export const dates =
  wedding.days.map((d) => dateLabel(d.date, { day: 'numeric' })).join(' – ') + ' ' + month;
export function timeLabel(time: string) {
  const [h, m] = time.split(':');
  return (+h % 12 || 12) + ':' + m + (+h < 12 ? ' AM' : ' PM');
}
