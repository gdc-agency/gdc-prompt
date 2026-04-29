import img1 from '@/assets/images/photos/1.jpg';
import img3 from '@/assets/images/photos/3.jpg';
import img4 from '@/assets/images/photos/4.jpg';
import img5 from '@/assets/images/photos/5.jpg';
import img6 from '@/assets/images/photos/6.jpg';
import img7 from '@/assets/images/photos/7.jpg';
import Footer from '@/components/common/Footer';
import Navbar from '@/components/layout/Navbar';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
const galleryItems = [{
  image: img1,
  title: 'Smart Desk v2.0',
  description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
  category: ['web']
}, {
  image: img7,
  title: 'Task Manager',
  description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
  category: ['graphic']
}, {
  image: img3,
  title: 'Portfolio Manager',
  description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
  category: ['web', 'photography']
}, {
  image: img4,
  title: 'Smart Office v2.0',
  description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
  category: ['illustrator']
}, {
  image: img5,
  title: 'Online Conference',
  description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
  category: ['web', 'photography']
}, {
  image: img6,
  title: 'Virtual Receptionist',
  description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
  category: ['graphic']
}];
export const metadata = {
  title: 'Portfolio Grid'
};
const PortfolioGrid = () => {
  return <>
      <Navbar buttonVariant="outline-secondary" theme="light" />
      <Hero />
      <Gallery galleryItems={galleryItems} />
      <Footer />
    </>;
};
export default PortfolioGrid;