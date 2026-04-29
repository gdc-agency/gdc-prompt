import Footer from '@/components/common/Footer';
import Navbar from '@/components/layout/Navbar';
import Benefits from './components/Benefits';
import CTA from './components/CTA';
import Culture from './components/Culture';
import Hero from './components/Hero';
import Vacancies from './components/Vacancies';
import { benefits, vacancies } from './data';
export const metadata = {
  title: 'Career Landing'
};
const Career = () => {
  return <>
      <div className="bg-gradient2 position-relative">
        <Navbar buttonVariant="outline-secondary" theme="light" />
        <Hero />
      </div>
      <Benefits benefits={benefits} />
      <Culture />
      <Vacancies vacancies={vacancies} />
      <CTA />
      <Footer />
    </>;
};
export default Career;