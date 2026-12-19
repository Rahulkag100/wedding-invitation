export interface PersonDetails {
  label: string;
  name: string;
  sublabel?: string;
  grandFatherName?: string | null;
  grandMotherName?: string;
  fatherName: string;
  motherName: string;
  niwas?: string;
}

export interface EventInvite {
  label: string;
  subheading?: string;
  names: string[];
  familyLine?: string;
}

export type EventIconKind =
  | 'ganesh'
  | 'sakdi'
  | 'mehndi'
  | 'chaak'
  | 'haldi'
  | 'sangeet'
  | 'baarat'
  | 'wedding'
  | 'feast';

export interface EventDressCode {
  label: string;
  swatchFill: string;
  swatchStroke: string;
}

export interface WeddingEvent {
  id: EventIconKind;
  title: string;
  hindiTitle?: string;
  date: string;
  day: string;
  time: string;
  timeNote?: string;
  timeLabel?: string;
  venue?: string;
  hindiVenue?: string;
  venueLabel?: string;
  description?: string;
  dressCode?: EventDressCode;
  photo?: string;
  mapLink?: string;
  invite?: EventInvite;
}

export interface CelebrationGroup {
  id: string;
  hindiHeading: string;
  englishHeading: string;
  subHeading?: string;
  events: WeddingEvent[];
}

export interface CouplePhoto {
  src: string;
  alt: string;
  tag: string;
  title: string;
  hindiCaption: string;
}

export interface VenueInfo {
  tagline: string;
  title: string;
  mapImage: string;
  mapImageAlt: string;
  directionsUrl: string;
}

export const WEDDING_CONFIG = {
  coupleTitle: 'Harsh & Pragya',
  groomFirst: 'Harsh',
  brideFirst: 'Pragya',
  sanskritGreeting: 'श्री गणेशाय नमः',
  englishBlessing: 'With The Blessings Of Lord Ganesha',
  heroSubtitle: 'शुभ विवाह ✦ मंगलम्',
  locationLabel: 'Barwaha · Madhya Pradesh · India',
  revealHeadline: 'You Are Invited To Celebrate Love',
  weddingDateIso: '2027-01-15T13:30:00',
  scratchDateDay: 'Friday',
  scratchDateText: '15th January 2027',
  countdownTagline: 'Until Two Souls Become One',
  pastMessage: {
    badge: 'With Your Blessings',
    line1: 'Thank you for being part of our celebration.',
    line2: 'We are now married!',
  },
  calendarUrl: (() => {
    const params = new URLSearchParams({
      text: 'Harsh & Pragya Wedding',
      details:
        'You are cordially invited to celebrate the wedding of Harsh & Pragya at Mansa Club & Resort, Ujjain.',
      location: 'Mansa Club & Resort, Ujjain, Madhya Pradesh',
      dates: '20270115T080000Z/20270115T143000Z',
      ctz: 'Asia/Kolkata',
    });
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&${params.toString()}`;
  })(),
  mantraLines: [
    'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
    'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
  ],
  mantraAttribution: '— श्री गणेशाय नमः',
  celebrationsIntroLine:
    'विशेष अवसरों पर आपका स्नेहिल आगमन हमारे लिए हर्ष का विषय हैं।',
  celebrationsClosingLine:
    'आप सभी की उपस्थिति एवं आशीर्वाद सादर प्रार्थनीय हैं।',
  whatsappNumber: '917999690580',
  hashtag: '#harshWedsPragya',
  footerBlessing: 'शुभं भवतु',
  credits: {
    brand: 'LifeInPixelToons',
    brandUrl: null,
    phoneDisplay: null,
    phoneHref:null,
    instagramHandle: 'LifeInPixelToons',
    instagramUrl: 'https://www.instagram.com/lifeinpixeltoons',
  },
} as const;

export const GROOM_DETAILS: PersonDetails = {
  label: 'The Groom To-Be',
  name: 'Harsh Gupta',
  grandFatherName: null,
  fatherName: 'Sanjay Gupta',
  motherName: 'Renu Gupta',
  niwas: 'Barwaha',
};

export const BRIDE_DETAILS: PersonDetails = {
  label: 'The Bride To-Be',
  name: 'Pragya Bansal',
  fatherName: 'Pawan Bansal',
  motherName: 'Anita Bansal',
  niwas: 'Mhow',
};

export const CELEBRATION_GROUPS: CelebrationGroup[] = [
  {
    id: 'barwaha',
    hindiHeading: '॥ बड़वाह कार्यक्रम ॥',
    englishHeading: 'Barwaha Celebrations',
    events: [
      {
        id: 'ganesh',
        title: 'Shri Ganesh Pujan',
        hindiTitle: 'श्री गणेश पूजन',
        date: 'January 11, 2027',
        day: 'Monday',
        time: '10:00 AM',
        venue: 'Nij Niwas, Maheshwar Road, Barwaha',
        hindiVenue: 'निज निवास, महेश्वर रोड, बड़वाह',
        description: 'Invoking the auspicious blessings of Lord Ganesha to begin the festivities.',
      },
      {
        id: 'sakdi',
        title: 'Sakdi',
        hindiTitle: 'साकड़ी',
        date: 'January 12, 2027',
        day: 'Tuesday',
        time: '10:00 AM',
        venue: 'Bafna Dharmashala, Station Road, Barwaha',
        hindiVenue: 'बाफना धर्मशाला, स्टेशन रोड, बड़वाह',
        description: 'Warm traditional hospitality and joyous family gatherings.',
      },
      {
        id: 'mehndi',
        title: 'Mehndi Ceremony',
        hindiTitle: 'मेहंदी समारोह',
        date: 'January 12, 2027',
        day: 'Tuesday',
        time: '11:30 AM',
        venue: 'Bafna Dharmashala, Station Road, Barwaha',
        hindiVenue: 'बाफना धर्मशाला, स्टेशन रोड, बड़वाह',
        description: 'Intricate henna patterns, folk songs, and festive cheer.',
      },
      {
        id: 'chaak',
        title: 'Chaak',
        hindiTitle: 'चाक',
        date: 'January 12, 2027',
        day: 'Tuesday',
        time: '3:00 PM',
        venue: 'Nij Niwas, Maheshwar Road, Barwaha',
        hindiVenue: 'निज निवास, महेश्वर रोड, बड़वाह',
        description: 'Sacred ceremonial rhythms and blessings from elders.',
      },
    ],
  },
  {
    id: 'ujjain',
    hindiHeading: '॥ उज्जैन कार्यक्रम ॥',
    englishHeading: 'Ujjain Celebrations',
    subHeading: 'Mansa Club & Resort · मनसा क्लब एंड रिसॉर्ट',
    events: [
      {
        id: 'haldi',
        title: 'Haldi & Carnival',
        hindiTitle: 'हल्दी एवं कार्निवल',
        date: 'January 14, 2027',
        day: 'Thursday',
        time: '10:00 AM',
        timeLabel: 'As The Golden Hour Glows',
        venue: 'Mansa Club & Resort, Ujjain',
        hindiVenue: 'मनसा क्लब एंड रिसॉर्ट, उज्जैन',
        description: 'Golden hues, laughter, carnival vibes, and blessings before the big day.',
        dressCode: {
          label: 'Yellow & Mustard',
          swatchFill: '#EAB308',
          swatchStroke: '#7D5B16',
        },
        photo: '/images/venues/haldi.png',
      },
      {
        id: 'sangeet',
        title: 'Sangeet Night',
        hindiTitle: 'संगीत निशा',
        date: 'January 14, 2027',
        day: 'Thursday',
        time: '7:00 PM',
        venue: 'Mansa Club & Resort, Ujjain',
        hindiVenue: 'मनसा क्लब एंड रिसॉर्ट, उज्जैन',
        description: 'An evening of music, dance, and joyful memories.',
        dressCode: {
          label: 'Royal Maroon & Gold',
          swatchFill: '#6E1B1E',
          swatchStroke: '#C59B38',
        },
        photo: '/images/venues/sangeet.png',
      },
      {
        id: 'baarat',
        title: 'Var Nikasi',
        hindiTitle: 'वर निकासी',
        date: 'January 15, 2027',
        day: 'Friday',
        time: '10:00 AM',
        venue: 'Mansa Club & Resort, Ujjain',
        hindiVenue: 'मनसा क्लब एंड रिसॉर्ट, उज्जैन',
        description: 'The groom arrives in royal procession with dhol, dance, and celebration.',
        dressCode: {
          label: 'Pastel Ivory & Safa',
          swatchFill: '#F5E6C8',
          swatchStroke: '#7D5B16',
        },
        photo: '/images/venues/baarat.png',
      },
      {
        id: 'wedding',
        title: 'Shubh Lagna',
        hindiTitle: 'शुभ लग्न',
        date: 'January 15, 2027',
        day: 'Friday',
        time: '1:30 PM',
        venue: 'Mansa Club & Resort, Ujjain',
        hindiVenue: 'मनसा क्लब एंड रिसॉर्ट, उज्जैन',
        description: 'Two hearts, two families, one sacred beginning.',
        dressCode: {
          label: 'Crimson, Silk & Gold',
          swatchFill: '#991B1B',
          swatchStroke: '#C59B38',
        },
        photo: '/images/venues/phera.png',
      },
      {
        id: 'feast',
        title: 'Ashirwad Samaroh & Svaruchibhoj',
        hindiTitle: 'आशीर्वाद समारोह एवं स्वरुचिभोज',
        date: 'January 15, 2027',
        day: 'Friday',
        time: '12:00 PM Onwards',
        timeNote: 'दोपहर 12:00 बजे से आपके आगमन तक',
        venue: 'Mansa Club & Resort, Ujjain',
        hindiVenue: 'मनसा क्लब एंड रिसॉर्ट, उज्जैन',
        description: 'Blessings for the newlyweds followed by a grand wedding feast.',
        dressCode: {
          label: 'Festive Ethnic & Pastels',
          swatchFill: '#D97706',
          swatchStroke: '#7D5B16',
        },
        photo: '/images/venues/mayra.png',
      },
    ],
  },
];

export const CELEBRATIONS: WeddingEvent[] = CELEBRATION_GROUPS.flatMap((g) => g.events);

export const COUPLE_GALLERY: CouplePhoto[] = [
  {
    src: '/images/album/Harsh light 1.jpg',
    alt: 'Harsh and Pragya walking hand in hand past sandstone colonnade pillars',
    tag: '01 / 06 · THE PROMISE',
    title: 'A Walk Together',
    hindiCaption: 'स्वर्णिम पलों की मधुर शुरुआत',
  },
  {
    src: '/images/album/Harsh light 2.jpg',
    alt: 'Harsh and Pragya smiling together in warm golden sunlight',
    tag: '02 / 06 · GOLDEN HOUR',
    title: 'In Warm Sunlight',
    hindiCaption: 'संध्या की सुनहरी आभा में साथ',
  },
  {
    src: '/images/album/Harsh light 3.jpg',
    alt: 'Harsh and Pragya standing under marigold blooms and wicker lanterns',
    tag: '03 / 06 · TRADITION',
    title: 'Beneath Marigold Blooms',
    hindiCaption: 'गेंदे और फूलों की सुगंधित छांव',
  },
  {
    src: '/images/album/Harsh gray 3.jpg',
    alt: 'Harsh and Pragya holding hands in the evening colonnade',
    tag: '04 / 06 · FOREVER',
    title: 'Hand in Hand',
    hindiCaption: 'हाथों में हाथ, जीवन भर का साथ',
  },
  {
    src: '/images/album/Harsh gray 1.jpg',
    alt: 'Harsh and Pragya sharing a quiet moment by the stone balustrade at night',
    tag: '05 / 06 · TWILIGHT',
    title: 'By The Stone Terrace',
    hindiCaption: 'चाँदनी रात में मधुर संवाद',
  },
  {
    src: '/images/album/Harsh gray 6.jpg',
    alt: 'Harsh and Pragya smiling beneath sparkling fairy lights',
    tag: '06 / 06 · CELEBRATION',
    title: 'Lights & Laughter',
    hindiCaption: 'दीपों की रोशनी में खिलखिलाती हँसी',
  },
];

export const VENUE_INFO: VenueInfo = {
  tagline: 'Find Your Way To Us',
  title: 'Mansa Club & Resort',
  mapImage: '/images/venues/mansa-club-map.png',
  mapImageAlt: 'Illustrated wedding map showing the journey to Mansa Club & Resort',
  directionsUrl: 'https://maps.app.goo.gl/GLPoEbNbdaPESx589',
};
