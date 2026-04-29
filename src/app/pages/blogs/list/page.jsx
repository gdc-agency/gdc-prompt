import blog from '@/assets/images/blog/hero.jpg';
import Blogs from './components/Blogs';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
export const metadata = {
  title: 'Blogs'
};
const BlogList = () => {
  return <>
      <div className="header-7" style={{
      backgroundImage: `url(${blog.src})`
    }}>
        <div className="overlay"></div>
        <Header />
        <Hero />
      </div>
      <Blogs />
      <Footer />
    </>;
};
export default BlogList;