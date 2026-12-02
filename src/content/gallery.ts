import type { ImageAsset } from "@/types/portfolio";

export interface GalleryItem extends ImageAsset {
  id: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gallery-01",
    src: "/images/gallery/gallery-01.jpg",
    alt: "Stunt Master Sree on set in front of stunt crash pads with an action collaborator",
    width: 1024,
    height: 576,
  },
  {
    id: "gallery-02",
    src: "/images/gallery/gallery-02.jpg",
    alt: "Stunt Master Sree holding the Mirai Brahmand Blockbuster memento on stage",
    width: 576,
    height: 1024,
  },
  {
    id: "gallery-03",
    src: "/images/gallery/gallery-03.jpg",
    alt: "Stunt Master Sree directing a scene behind an ARRI cinema camera with a microphone",
    width: 1024,
    height: 475,
  },
  {
    id: "gallery-04",
    src: "/images/gallery/gallery-04.jpg",
    alt: "Stunt Master Sree posing with music composer Devi Sri Prasad",
    width: 1024,
    height: 576,
  },
  {
    id: "gallery-05",
    src: "/images/gallery/gallery-05.jpg",
    alt: "Outdoor road action camera setup with stunt and camera crew at golden hour",
    width: 1024,
    height: 576,
  },
  {
    id: "gallery-06",
    src: "/images/gallery/gallery-06.jpg",
    alt: "Stunt Master Sree blocking an action sequence on set with Nagarjuna",
    width: 1024,
    height: 682,
  },
  {
    id: "gallery-07",
    src: "/images/gallery/gallery-07.jpg",
    alt: "Stunt Master Sree briefing Dhanush and Rashmika Mandanna on a film set",
    width: 1024,
    height: 682,
  },
  {
    id: "gallery-08",
    src: "/images/gallery/gallery-08.jpg",
    alt: "Stunt Master Sree demonstrating movement blocking with Naga Chaitanya on set",
    width: 840,
    height: 903,
  },
  {
    id: "gallery-09",
    src: "/images/gallery/gallery-09.jpg",
    alt: "Stunt Master Sree seated on a green-screen studio stage with Naga Chaitanya",
    width: 1024,
    height: 768,
  },
  {
    id: "gallery-10",
    src: "/images/gallery/gallery-10.jpg",
    alt: "Stunt Master Sree reviewing action playback at the on-set video monitor with director Sekhar Kammula and crew",
    width: 960,
    height: 720,
  },
];
