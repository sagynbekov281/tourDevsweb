import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Why from '../components/sections/Why';
import Stages from '../components/sections/Stages';
import Partners from '../components/sections/Partners';
import Plans from '../components/sections/Plans';
import Reviews from '../components/sections/Reviews';
import Tools from '../components/sections/Tools';
import Faq from '../components/sections/Faq';
import Cta from '../components/sections/Cta';
import ContactBlock from '../components/sections/ContactBlock';
// Order follows the mockup + TZ: hero → services → about → projects → why → stages → partners → plans → reviews → stack → FAQ → CTA → contacts.
// Projects / partners / reviews / FAQ are hidden when the backend has no published records (placeholders show only in design mode).
export default function Home() {
  return (<><Hero /><Services /><About /><Projects limit={3} hideEmpty /><Why /><Stages /><Partners /><Plans /><Reviews /><Tools /><Faq /><Cta /><ContactBlock /></>);
}
