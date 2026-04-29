import Navbar from '@/components/layout/Navbar';
import Blogs from './components/Blogs';
import Clients from './components/Clients';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Portfolios from './components/Portfolios';
import Services from './components/Services';
import Vacancies from './components/Vacancies';
import { blogPosts, jobDetails, projects, services } from './data';
export const metadata = {
  title: 'Agency Landing'
};
const Agency = () => {
  return <>
      <div className="header-4">
        <Navbar buttonVariant="outline-secondary" theme="light" />
        <Hero />
      </div>
      <Services services={services} />
      <Portfolios portfolios={projects} />
      <Clients />
      <Blogs blogs={blogPosts} />
      <Vacancies jobDetails={jobDetails} />
      <Footer />
    </>;
};
export default Agency;