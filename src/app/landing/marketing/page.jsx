import Footer2 from '@/components/common/Footer2';
import Navbar from '@/components/layout/Navbar';
import Features from './components/Features';
import Features2 from './components/Features2';
import Features3 from './components/Features3';
import Features4 from './components/Features4';
import Hero from './components/Hero';
import { features } from './data';
import Testimonial from './components/Testimonial';
export const metadata = {
  title: 'Marketing Landing'
};
const Marketing = () => {
  return <>
      <div className="header-3">
        <Navbar buttonVariant="outline-primary" theme="light" />
        <Hero />
      </div>
      <Features features={features} />
      <Features2 />
      <Features3 />
      <Features4 />
      <Testimonial />
      <Footer2 />
    </>;
};
export default Marketing;