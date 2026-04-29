import Navbar from '@/components/layout/Navbar';
import About from './components/About';
import Features from './components/Features';
import Footer from './components/Footer';
import Hero from './components/Hero';
import SpaceOptions from './components/SpaceOptions';
import Testimonials from './components/Testimonials';
import { features, spaceOptions, testimonials } from './data';
export const metadata = {
  title: 'CoWorking Landing'
};
const Coworking = () => {
  return <>
      <div className="header-5">
        <Navbar buttonVariant="outline-orange" theme="light" />
        <Hero />
      </div>
      <About />
      <Features features={features} />
      <SpaceOptions spaceOptions={spaceOptions} />
      <Testimonials testimonials={testimonials} />
      <Footer />
    </>;
};
export default Coworking;