import Footer from '@/components/common/Footer';
import Navbar from '@/components/layout/Navbar';
import { Col, Container, Row } from 'react-bootstrap';
import FAQs from './components/FAQs';
import HelpLinks from './components/HelpLinks';
import Hero from './components/Hero';
import SupportCenter from './components/SupportCenter';
import { helpLinks } from './data';
export const metadata = {
  title: 'Prompt - Get all Help'
};
const Help = () => {
  return <>
      <Navbar buttonVariant="outline-secondary" theme="light" />
      <Hero />
      <section className="section py-5 py-lg-8 mb-5 mb-sm-0 position-relative">
        <Container>
          <Row>
            <Col lg={8}>
              <HelpLinks helpLinks={helpLinks} />
              <FAQs />
            </Col>
            <Col lg={4}>
              <SupportCenter />
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />
    </>;
};
export default Help;