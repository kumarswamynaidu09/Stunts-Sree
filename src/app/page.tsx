import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Works } from "@/components/sections/Works";
import { galleryItems } from "@/content/gallery";
import { getAllWorks, getFeaturedWorks, getProfile } from "@/lib/content";

export default function HomePage() {
  const profile = getProfile();
  const allWorks = getAllWorks();
  const featuredWorks = getFeaturedWorks(allWorks);
  const displayedWorks = featuredWorks.length > 0 ? featuredWorks : allWorks;

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Gallery items={galleryItems} />
      <Works
        works={displayedWorks}
        totalCount={allWorks.length}
        imdbUrl={profile.imdbUrl}
        showreel={profile.showreel}
      />
      <Contact profile={profile} />
    </>
  );
}
