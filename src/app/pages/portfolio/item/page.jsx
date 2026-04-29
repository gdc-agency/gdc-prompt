import Footer from '@/components/common/Footer';
import Navbar from '@/components/layout/Navbar';
import Content from './components/Content';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Testimonial from './components/Testimonial';
export const metadata = {
  title: 'Portfolio Items'
};
const PortfolioItem = () => {
  return <>
      <Navbar buttonVariant="outline-secondary" theme="light" />
      <Hero />
      <Content />
      <Testimonial />
      <Navigation />
      <Footer />
    </>;
};
export default PortfolioItem;