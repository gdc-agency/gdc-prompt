import Navbar from '@/components/layout/Navbar';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import { projects, services, testimonials } from './data';
export const metadata = {
  title: 'PortFolio Landing'
};
const Portfolio = () => {
  return <>
      <div className="header-6">
        <Navbar buttonVariant="outline-secondary" centered theme="light" />
        <Hero />
      </div>
      <Services services={services} />
      <Projects projects={projects} />
      <Testimonials testimonials={testimonials} />
      <CTA />
      <Footer />
    </>;
};
export default Portfolio;