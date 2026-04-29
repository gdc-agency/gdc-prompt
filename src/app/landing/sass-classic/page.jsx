import Clients from '@/components/common/Clients';
import FAQs from '@/components/common/FAQs';
import Features from '@/components/common/Features';
import FeedbackTestimonial from '@/components/common/FeedbackTestimonial';
import Footer from '@/components/common/Footer';
import PricingCards from '@/components/common/PricingCards';
import Navbar from '@/components/layout/Navbar';
import Hero from './components/Hero';
export const metadata = {
  title: 'SassClassic Landing'
};
const SassClassic = () => {
  return <>
      <Navbar buttonVariant="primary" centered theme="light" />
      <Hero />
      <Features />
      <Clients />
      <FeedbackTestimonial />
      <PricingCards className="bg-gradient3" />
      <FAQs />
      <Footer />
    </>;
};
export default SassClassic;