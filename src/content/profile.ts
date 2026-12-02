import type { Profile } from "@/types/portfolio";

const IMDB_PROFILE_URL = "https://www.imdb.com/name/nm9951535/";

/**
 * Owner-editable profile data for Sree Stunt (Stunt Master Sree / Stunts Sree).
 * Replace booking email, additional social links, and owner portrait/stills as needed.
 */
export const profile: Profile = {
  displayName: "Sree Stunt",
  wordmark: "SREE STUNT",
  role: "Stunt Director & Action Choreographer",
  tagline:
    "Stunt Master Sree — practical action choreography and stunt direction across Indian cinema.",
  heroTagline: "Action. Precision. Cinema.",
  heroStatement:
    "Indian stunt director crafting high-impact practical action, fight choreography, and rigging across Telugu, Tamil, Hindi, Gujarati, and Punjabi cinema.",
  heroVideoUrl: "/media/hero-sequence.mp4",
  heroMobileVideoUrl: "/media/hero-mobile.mp4",
  bio: [
    "Sree Stunt — widely credited as Stunt Master Sree, Stunts Sree, and Sridhar — is an Indian stunt and fight director working predominantly in Telugu cinema alongside Tamil, Hindi, Gujarati, and Punjabi feature films.",
    "Beginning his career as a stunt performer in 1995, he spent over two decades mastering on-set action mechanics before stepping up as an independent stunt and action director in 2016.",
    "His filmography spans pan-India spectacles, period action epics, and contemporary thrillers including Kuberaa, Karthikeya 2, Love Story, Disco Raja, Naa Peru Surya, Fidaa, and Dhruva.",
  ],
  specialties: [
    "Action & Fight Direction",
    "Close-Quarters Combat Choreography",
    "Wire Rigging & Aerial Stunts",
    "Precision Vehicle & Chase Sequences",
    "Period & Historical Action Staging",
    "Second Unit Action Supervision",
  ],
  verifiedAchievements: [
    "Active in the Indian film stunt department since 1995; independent stunt director since 2016.",
    "Credited across Telugu, Tamil, Hindi, Gujarati, and Punjabi feature productions.",
    "Verified IMDb filmography profile: imdb.com/name/nm9951535.",
  ],
  portrait: {
    src: "/images/profile/sree-portrait.jpg",
    alt: "Stunt Master Sree speaking on stage with a microphone",
    width: 681,
    height: 1024,
  },
  heroPoster: {
    src: "/images/profile/hero-poster.jpg",
    alt: "Stunt performer mid-leap on practical wire rigging across a rain-slicked night film set lit by warm amber floodlights",
    width: 1920,
    height: 1080,
  },
  showreel: {
    title: "Sree Stunt — Action Showreel",
    poster: {
      src: "/images/profile/hero-poster.jpg",
      alt: "Poster frame for the Sree Stunt action showreel on a rain-slicked night set",
      width: 1920,
      height: 1080,
    },
    videoUrl: undefined,
    videoUrls: ["/media/showreel-1.mp4", "/media/showreel-2.mp4"],
    captionsUrl: undefined,
    description:
      "Practical stunt sequences and on-set action choreography by Sree Stunt.",
  },
  email: "booking@example.com",
  location: "Hyderabad, India — Available nationwide & internationally",
  contactStatement:
    "Direct production inquiries for stunt direction, action choreography, second unit direction, and technical rigging consultation.",
  imdbUrl: IMDB_PROFILE_URL,
  socials: [
    {
      id: "imdb",
      label: "IMDb",
      href: IMDB_PROFILE_URL,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/",
    },
    {
      id: "vimeo",
      label: "Vimeo",
      href: "https://vimeo.com/",
    },
  ],
};
