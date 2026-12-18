import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import About from '../components/sections/About';
import Solutions from '../components/sections/Solutions';
import Why from '../components/sections/Why';
import Stages from '../components/sections/Stages';
import Partners from '../components/sections/Partners';
import Plans from '../components/sections/Plans';
import Reviews from '../components/sections/Reviews';
import Tools from '../components/sections/Tools';
import Faq from '../components/sections/Faq';
import ContactBlock from '../components/sections/ContactBlock';
import Cta from '../components/sections/Cta';
export default function Home() {
  return (<><Hero /><Services /><About /><Solutions /><Why /><Stages /><Partners /><Plans limit={3} /><Reviews /><Tools /><Faq /><Cta /><ContactBlock /></>);
}
