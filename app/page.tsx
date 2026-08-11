import Opening from '@/sections/Opening';
import PersonalChapter from '@/sections/PersonalChapter';
import Transition from '@/sections/Transition';
import ProfessionalIntro from '@/sections/ProfessionalIntro';
import Experience from '@/sections/Experience';
import SelectedWork from '@/sections/SelectedWork';
import Capabilities from '@/sections/Capabilities';
import CurrentlyExploring from '@/sections/CurrentlyExploring';
import Contact from '@/sections/Contact';

export default function Home() {
  return (
    <>
      <Opening />
      <PersonalChapter />
      <Transition />
      <ProfessionalIntro />
      <Experience />
      <SelectedWork />
      <Capabilities />
      <CurrentlyExploring />
      <Contact />
    </>
  );
}
