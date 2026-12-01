import type { ImageMetadata } from "astro"
import type { IconType } from "react-icons"
import {
  FaBaby,
  FaBookOpenReader,
  FaBookQuran,
  FaHandHoldingDollar,
  FaHandHoldingHeart,
  FaKaaba,
  FaMoon,
  FaMosque,
  FaRing,
} from "react-icons/fa6"

// Photos live in src/assets/ rather than public/ so the build fingerprints their
// filenames (`_astro/eid-prayer-01.<hash>.jpg`). Replacing a photo changes the hash,
// so the URL changes and no browser can serve a stale copy. public/ is reserved for
// branding and other files that need a fixed, predictable URL.
const photos = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/programmes/**/*.jpg",
  { eager: true }
)

/** Resolve a path relative to `src/assets/programmes/` to its built image. */
export function programmePhoto(path: string): ImageMetadata {
  const module = photos[`../assets/programmes/${path}`]
  if (!module) throw new Error(`No programme photo at src/assets/programmes/${path}`)
  return module.default
}

export interface ProgrammeImage {
  /** Astro/Vite image metadata — `.src` is the fingerprinted URL. */
  photo: ImageMetadata
  alt: string
}

export interface Programme {
  slug: string
  title: string
  summary: string
  body: string
  icon: IconType
  /** First gallery image also serves as the hero/teaser image. Empty for programmes with no photo archive. */
  gallery: ProgrammeImage[]
}

export const programmes: Programme[] = [
  {
    slug: "jummah-service",
    title: "Jummah Service",
    summary: "Our weekly Friday congregation — the heartbeat of the centre.",
    body: "Our weekly congregational Friday (Jumu'ah) prayer is the heartbeat of the centre, bringing the community together each week for worship and reminder. Service runs from approximately 1:00–1:30pm, with the khutbah delivered by the Imam and visiting scholars. Special editions mark moments such as the new Hijra year.",
    icon: FaMosque,
    gallery: [
      {
        photo: programmePhoto("jummah-service/jummah-service-03.jpg"),
        alt: "The Imam delivering the khutbah at the lectern beside the Al-Muhsinoon banner during a Jummah Service",
      },
      {
        photo: programmePhoto("jummah-service/jummah-service-01.jpg"),
        alt: "Friday khutbah being delivered at the lectern, Jummah Service 2018",
      },
      {
        photo: programmePhoto("jummah-service/jummah-service-02.jpg"),
        alt: "Congregation gathered for Friday prayer, Jummah Service 2018",
      },
    ],
  },
  {
    slug: "madrasa",
    title: "Madrasa",
    summary: "Weekend Qur'an and Islamic studies for children and young people.",
    body: "Weekend Qur'an and Islamic studies classes for children and young people. Saturday Madrasa and Sunday Madrasa each run from 12:00pm to 3:00pm, teaching Qur'anic recitation, Islamic knowledge, and good character in a welcoming environment.",
    icon: FaBookQuran,
    gallery: [
      {
        photo: programmePhoto("madrasa/madrasa-01.jpg"),
        alt: "Al-Muhsinoon Madrasa winter timetable",
      },
    ],
  },
  {
    slug: "eid-prayer",
    title: "Eid Prayer",
    summary: "One of the largest, most joyful gatherings on our calendar.",
    body: "Every year the community gathers for the Eid congregational prayer and celebration — one of the largest and most joyful events on our calendar, bringing together families from across Manchester. Our archive spans 2017, 2018, and 2019.",
    icon: FaMoon,
    gallery: [
      {
        photo: programmePhoto("eid-prayer/eid-prayer-01.jpg"),
        alt: "Imam addressing the full congregation, Eid Prayer 2019",
      },
      {
        photo: programmePhoto("eid-prayer/eid-prayer-02.jpg"),
        alt: "Father and son making du'a together, Eid Prayer 2017",
      },
      {
        photo: programmePhoto("eid-prayer/eid-prayer-03.jpg"),
        alt: "Large community group photo under the Eid banner, 2018",
      },
      {
        photo: programmePhoto("eid-prayer/eid-prayer-04.jpg"),
        alt: "Two women smiling together, Eid Prayer 2018",
      },
      {
        photo: programmePhoto("eid-prayer/eid-prayer-05.jpg"),
        alt: "Group of women in colourful Eid attire, 2017",
      },
    ],
  },
  {
    slug: "hajj-and-umrah",
    title: "Hajj & Umrah",
    summary: "Travelling to Makkah together — children and elders side by side.",
    body: "Al-Muhsinoon travels to the Holy Land as a community, supporting members through Umrah and the rites of Hajj. Our groups are deliberately intergenerational — grandparents making the journey of a lifetime, parents, and children young enough to be making their first, standing together in ihram at the Kaaba and on the plains of Arafat. Everyone is welcome: first-time pilgrims are supported with preparation and guidance through each rite, and nobody travels alone. Our gallery is from the 2022 group.",
    icon: FaKaaba,
    gallery: [
      {
        photo: programmePhoto("hajj-and-umrah/hajj-and-umrah-01.jpg"),
        alt: "Three generations of the Al-Muhsinoon group gathered inside Masjid al-Haram, Hajj & Umrah 2022",
      },
      {
        photo: programmePhoto("hajj-and-umrah/hajj-and-umrah-02.jpg"),
        alt: "Fathers and sons in ihram together in Makkah, Hajj & Umrah 2022",
      },
      {
        photo: programmePhoto("hajj-and-umrah/hajj-and-umrah-03.jpg"),
        alt: "Pilgrims of all ages in front of the Kaaba, Hajj & Umrah 2022",
      },
      {
        photo: programmePhoto("hajj-and-umrah/hajj-and-umrah-04.jpg"),
        alt: "Group in Al-Muhsinoon-branded caps outside the Haram, Hajj & Umrah 2022",
      },
      {
        photo: programmePhoto("hajj-and-umrah/hajj-and-umrah-05.jpg"),
        alt: "Pilgrims at Jabal al-Rahmah on the plain of Arafat, Hajj & Umrah 2022",
      },
    ],
  },
  {
    slug: "lectures-ramadan-bayaan",
    title: "Lectures & Ramadan Bayaan",
    summary: "Visiting scholars on faith, family, law and community life.",
    body: "Throughout the year the centre hosts lectures and symposiums with visiting scholars and guest speakers, covering faith, family, law, and community life. The flagship event in this strand is our Annual Ramadan Bayaan, which brings respected scholars to deliver in-depth lectures during the blessed month — past editions have featured Prof. Mashood Baderin (Professor of Law, SOAS, University of London) on \"The Benefit of Zakat to Humanity,\" and Dr. Imran Alawiye. All events are open to the community — come one, come all.",
    icon: FaBookOpenReader,
    gallery: [
      {
        photo: programmePhoto("lectures-ramadan-bayaan/lectures-ramadan-bayaan-01.jpg"),
        alt: "Annual Ramadan Bayaan lecture flyer",
      },
      {
        photo: programmePhoto("lectures-ramadan-bayaan/lectures-ramadan-bayaan-02.jpg"),
        alt: "Guest speaker addressing the hall during a Ramadan lecture, 2017",
      },
      {
        photo: programmePhoto("lectures-ramadan-bayaan/lectures-ramadan-bayaan-03.jpg"),
        alt: "1438 AH Ramadan Lecture flyer, 2017",
      },
    ],
  },
  {
    slug: "minding-and-mending",
    title: "Minding & Mending",
    summary: "Our flagship welfare programme — shaping the future of future leaders.",
    body: "Minding & Mending is our flagship welfare and community programme — the charitable heart of Al-Muhsinoon, billed as \"Monthly Family Bonding — shaping the future of future leaders.\" It combines on-the-ground outreach, monthly family-bonding sessions, certificate-awarding for young people, family day trips, and social events — and has grown into \"Minding & Mending on the Road — International.\"",
    icon: FaHandHoldingHeart,
    gallery: [
      {
        photo: programmePhoto("minding-and-mending/minding-and-mending-01.jpg"),
        alt: "Minding & Mending volunteer outreach team in branded orange, 2018",
      },
      {
        photo: programmePhoto("minding-and-mending/minding-and-mending-02.jpg"),
        alt: "Girls receiving their Minding & Mending certificates, 2018",
      },
      {
        photo: programmePhoto("minding-and-mending/minding-and-mending-03.jpg"),
        alt: "Family day trip group at Gulliver's World",
      },
      {
        photo: programmePhoto("minding-and-mending/minding-and-mending-04.jpg"),
        alt: "Volunteer sharing a warm moment with the coach driver, 2018",
      },
      {
        photo: programmePhoto("minding-and-mending/minding-and-mending-05.jpg"),
        alt: "Toddler in a branded Minding & Mending polo shirt, 2018",
      },
    ],
  },
  {
    slug: "zakat-and-sadaqah",
    title: "Zakat & Sadaqah Support",
    summary: "Zakat collected and distributed within the local community.",
    body: "Zakat collected and distributed within the local community — food parcels and emergency hardship grants for the families who need them most.",
    icon: FaHandHoldingDollar,
    gallery: [],
  },
  {
    slug: "aqeeqah-naming-ceremony",
    title: "Aqeeqah & Naming Ceremony",
    summary: "Welcoming newborns into the community with the Sunnah of Aqeeqah.",
    body: "The centre supports families in observing the Sunnah of Aqeeqah and welcoming newborns with a naming ceremony. Our gallery features the naming ceremony of baby Amira — a joyful family occasion held with the community.",
    icon: FaBaby,
    gallery: [
      {
        photo: programmePhoto("aqeeqah-naming-ceremony/aqeeqah-naming-ceremony-01.jpg"),
        alt: "Mother cradling newborn baby Amira at her naming ceremony",
      },
      {
        photo: programmePhoto("aqeeqah-naming-ceremony/aqeeqah-naming-ceremony-02.jpg"),
        alt: "Parents with baby Amira at the naming ceremony",
      },
      {
        photo: programmePhoto("aqeeqah-naming-ceremony/aqeeqah-naming-ceremony-03.jpg"),
        alt: "Naming ceremony moment under the banner for baby Amira",
      },
    ],
  },
  {
    slug: "nikkah",
    title: "Nikkah",
    summary: "Marriage solemnisation within the Islamic tradition.",
    body: "Al-Muhsinoon conducts Nikkah ceremonies, supporting couples to begin married life within the Islamic tradition and surrounded by community. Ceremonies are officiated by the Amir, Imam Munir Ajikanle M. Hussein.",
    icon: FaRing,
    gallery: [
      {
        photo: programmePhoto("nikkah/nikkah-01.jpg"),
        alt: "Signing the Al-Muhsinoon marriage certificate, Nikkah 2016",
      },
      {
        photo: programmePhoto("nikkah/nikkah-02.jpg"),
        alt: "The bride's side signing the marriage register, Nikkah 2016",
      },
      {
        photo: programmePhoto("nikkah/nikkah-03.jpg"),
        alt: "Guests in colourful attire at the Nikkah ceremony, 2016",
      },
      {
        photo: programmePhoto("nikkah/nikkah-04.jpg"),
        alt: "Wide shot of the high table at the Nikkah ceremony, 2016",
      },
    ],
  },
]
