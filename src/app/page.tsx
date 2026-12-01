import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Works } from "@/components/sections/Works";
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
