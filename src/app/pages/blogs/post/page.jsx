import Navbar from '@/components/layout/Navbar';
import Comments from './components/Comments';
import Footer from './components/Footer';
import Hero from './components/Hero';
import PostContent from './components/PostContent';
import PostNavigation from './components/PostNavigation';
export const metadata = {
  title: 'Blog Post'
};
const Post = () => {
  return <>
      <Navbar buttonVariant="outline-secondary" centered theme="light" />
      <Hero />
      <PostContent />
      <PostNavigation />
      <Comments />
      <Footer />
    </>;
};
export default Post;