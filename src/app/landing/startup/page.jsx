import Footer2 from '@/components/common/Footer2';
import Navbar from '@/components/layout/Navbar';
import Clients from './components/Clients';
import Features from './components/Features';
import Hero from './components/Hero';
import Integrations from './components/Integrations';
import Pricing from './components/Pricing';
import { integrations, planFeatures } from './data';
export const metadata = {
  title: 'Startup Landing'
};
const Startup = () => {
  return <>
      <div className="header-7">
        <Navbar buttonVariant="secondary" theme="light" centered />
        <Hero />
      </div>
      <Clients />
      <Features />
      <Integrations integrations={integrations} />
      <Pricing planFeatures={planFeatures} />
      <Footer2 socialIcon />
    </>;
};
export default Startup;