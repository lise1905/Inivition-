// Everything a guest reads lives here. Edit this file to change wording, dates, places or photos.

export interface EventDetails {
  id: 'betrothal' | 'wedding';
  name: string;
  /** The +05:30 offset keeps both events on India Standard Time for guests anywhere in the world. */
  start: string;
  weekday: string;
  day: string;
  month: string;
  time: string;
  church: string;
  map: string;
}

export interface Chapter {
  number: string;
  label: string;
  title: string;
  text: string;
  /**
   * File name inside public/photos, e.g. 'chapter-1.jpg'. Leave empty to show the picture we made.
   * Chapters Four and Five play the ring exchange and marriage films instead.
   */
  photo?: string;
}

/** The family behind one of the two names. It appears below the name when the two names move apart. */
export interface Family {
  name: string;
  child: 'son of' | 'daughter of';
  father: string;
  mother: string;
  /** A line for brothers and sisters, e.g. 'Brother of Anna and Mathew'. Leave it empty to hide the line. */
  siblings: string;
}

/** One line of a film: `at` is the second when it appears. */
export interface Beat {
  at: number;
  line: string;
}

export const couple = { groom: 'Ligin', bride: 'Lis' };

export const families: { groom: Family; bride: Family } = {
  groom: { name: couple.groom, child: 'son of', father: 'Mr Abraham Joseph', mother: 'Mrs Jessy Abraham', siblings: '' },
  bride: { name: couple.bride, child: 'daughter of', father: 'Mr Joseph Na', mother: 'Mrs Rani Joseph', siblings: '' },
};

export const site = {
  title: 'Ligin & Lis | January 2027',
  description:
    'Together with our families, we invite you to celebrate our betrothal on 16 January and our wedding on 25 January 2027.',
  /** Full web address once the page is hosted. WhatsApp needs it to show the preview picture. */
  url: '',
};

export const song = { title: 'A Thousand Years', src: 'audio/a-thousand-years.mp3' };

/** Main photo: a file name inside public/photos, e.g. 'hero.jpg'. Empty keeps the end of the dance film. */
export const heroPhoto = '';

export const invitation =
  'Together with our families, we invite you to celebrate our betrothal and wedding.';

/** Seconds the auto scroll rests at each place, so guests can read it. It always waits for a film to end. */
export const rests = {
  invitation: 3.5,
  families: 6,
  countdown: 4,
  /** "Our celebrations" and "Our story" */
  heading: 1.5,
  /** Each of the two celebrations */
  event: 5,
  /** Each chapter of the story */
  chapter: 7,
  /** Each screen of the photo gallery */
  preWedding: 6,
  guestbook: 4,
  /** Each screen of the guests' wishes */
  wishes: 5,
};

export const events: [EventDetails, EventDetails] = [
  {
    id: 'betrothal',
    name: 'Betrothal',
    start: '2027-01-16T11:30:00+05:30',
    weekday: 'Saturday',
    day: '16',
    month: 'January 2027',
    time: '11:30 AM IST',
    church: 'Mary Matha Church, Kuttoor',
    map: 'https://share.google/2znrKUQnD4rq7Bd9W',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    start: '2027-01-25T11:30:00+05:30',
    weekday: 'Monday',
    day: '25',
    month: 'January 2027',
    time: '11:30 AM IST',
    church: 'Assumption Syro-Malabar Forane Church, Erumely',
    map: 'https://share.google/wRlqNBQVOmP44c2ZR',
  },
];

export const chapters: Chapter[] = [
  {
    number: 'Chapter One',
    label: 'First Whisper',
    title: 'Written by Grace',
    text: 'Long before our paths crossed, God was quietly preparing our hearts for each other—bringing two separate lives together in His perfect time.',
    photo: '',
  },
  {
    number: 'Chapter Two',
    label: 'The Fixation',
    title: 'Two Families Say Yes',
    text: 'On May 9, with joyful hearts and thankful prayers, our families came together to fix our union—turning a quiet hope into a blessed date to remember.',
    photo: '',
  },
  {
    number: 'Chapter Three',
    label: 'Family Blessing',
    title: 'Surrounded in Prayer',
    text: 'Through the constant prayers, love, and guidance of our parents and loved ones, our journey grew stronger and blossomed into a sacred calling.',
    photo: '',
  },
  {
    number: 'Chapter Four',
    label: 'The Betrothal',
    title: 'A Covenant of Faith',
    text: 'Standing before God and our loved ones, we take our first sacred step together—promising our hearts in faith, humility, and lasting love.',
  },
  {
    number: 'Chapter Five',
    label: 'The Wedding',
    title: 'Blessed as One',
    text: 'United in Christ, two lives become one. We humbly seek your prayers and would be deeply blessed by your presence as our forever begins.',
  },
];

/**
 * The photo gallery: files inside public/images, and what each one shows, for guests who cannot see it.
 * The layout is made for ten photos. The first and the last are shown large.
 */
export const gallery = [
  { file: 'prewedding-1.jpg', alt: 'Ligin and Lis hold hands under strings of lights on the beach' },
  { file: 'prewedding-2.jpg', alt: 'Lis smiles up at Ligin with her arm around his neck' },
  { file: 'prewedding-3.jpg', alt: 'Ligin and Lis hold out a sparkler together' },
  { file: 'prewedding-4.jpg', alt: 'Ligin and Lis light a sparkler' },
  { file: 'prewedding-10.jpg', alt: 'Ligin and Lis hold hands at dusk by the sea' },
  { file: 'prewedding-6.jpg', alt: 'Ligin and Lis look at each other over their sparklers' },
  { file: 'prewedding-7.jpg', alt: 'Ligin holds Lis from behind on the dark beach' },
  { file: 'prewedding-8.jpg', alt: 'Ligin and Lis smile at each other' },
  { file: 'prewedding-9.jpg', alt: 'Ligin and Lis hold hands, facing each other' },
  { file: 'prewedding-5.jpg', alt: 'Lis leans on Ligin’s shoulder, laughing, as they hold sparklers' },
];

/** Lines shown under the ring exchange film. */
export const ringBeats: Beat[] = [
  { at: 0, line: 'Each ring carries the other’s name.' },
  { at: 2.6, line: 'He places a ring on her hand.' },
  { at: 5.2, line: 'She places a ring on his.' },
  { at: 10.4, line: 'Their promise is made.' },
];

/** Lines shown under the marriage film. */
export const marriageBeats: Beat[] = [
  { at: 0, line: 'The church doors open.' },
  { at: 3.5, line: 'He lifts the minnu.' },
  { at: 5.6, line: 'He ties it around her neck.' },
  { at: 8.2, line: 'Two lives become one.' },
];

/** One tap fills the message box. Guests can edit the words before sending. */
export const blessingStarters = [
  { label: 'A prayer', text: 'May God bless your marriage and keep you close to each other and to Him.' },
  { label: 'A wish', text: 'Wishing you a lifetime of love, laughter and patience with each other.' },
  { label: 'From far away', text: 'We cannot be there in person, but our prayers are with you both on your day.' },
];

export const teams = [
  { player: 'Lis', name: 'Thrissur Gadies', side: 'Bride’s team' },
  { player: 'Ligin', name: 'Kottayam Achayans', side: 'Groom’s team' },
] as const;
