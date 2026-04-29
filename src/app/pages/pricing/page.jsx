import Navbar from '@/components/layout/Navbar';
import Benefits from './components/Benefits';
import CTA from './components/CTA';
import FAQs from './components/FAQs';
import Footer from './components/Footer';
import Hero from './components/Hero';
import PricingPlans from './components/PricingPlans';
import { benefits, plans } from './data';
export const metadata = {
  title: 'Pricing'
};
const Pricing = () => {
  return <>
      <Navbar buttonVariant="outline-secondary" theme="light" />
      <Hero />
      <PricingPlans plans={plans} />
      <Benefits benefits={benefits} />
      <FAQs />
      <CTA />
      <Footer />
    </>;
};
export default Pricing;