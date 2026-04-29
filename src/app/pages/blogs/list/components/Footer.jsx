import { Col, Container, Row } from 'react-bootstrap';
import { currentYear, developedBy, developedByLink } from '@/assets/data/constants';
import logo from '@/assets/images/logo.png';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import Image from 'next/image';
import Link from 'next/link';
const Footer = () => {
  return <section className="pt-5 pb-4 bg-gradient3 position-relative">
      <Container>
        <Row>
          <Col>
            <Link className="navbar-brand me-lg-4 mb-2 me-auto d-flex align-items-center pt-0" href="/">
              <Image src={logo} height={30} alt="logo" />
            </Link>
            <p className="text-muted mb-4 w-50">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed consequuntur ratione voluptatem sequi nesciunt.
            </p>
          </Col>
          <div className="col-sm-auto">
            <div className="px-md-5">
              <h5 className="mb-4 mt-5 mt-lg-0">Resources</h5>
              <ul className="list-unstyled">
                <li className="my-3">
                  <a href="#" className="text-muted">
                    Blog
                  </a>
                </li>
                <li className="my-3">
                  <a href="#" className="text-muted">
                    FAQ
                  </a>
                </li>
                <li className="my-3">
                  <a href="#" className="text-muted">
                    Team of service
                  </a>
                </li>
                <li className="my-3">
                  <a href="#" className="text-muted">
                    Privacy policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-sm-auto">
            <div className="ps-md-5">
              <h5 className="mb-4 mt-5 mt-lg-0">Company</h5>
              <ul className="list-unstyled">
                <li className="my-3">
                  <a href="#" className="text-muted">
                    About
                  </a>
                </li>
                <li className="my-3">
                  <a href="#" className="text-muted">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Row>
        <hr />
        <Row className="text-md-start text-center">
          <Col md={6}>
            <p className="pb-0 mb-0 text-muted">
              {currentYear} © Prompt. All rights reserved. Crafted by{' '}
              <Link target="_blank" href={developedByLink}>
                {developedBy}
              </Link>
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <div className="align-items-end mt-md-0 mt-4">
              <ul className="list-unstyled mb-0">
                <li className="d-inline-block me-4">
                  <span role="button">
                    <IconifyIcon icon="lucide:facebook" height="20" width="20" />
                  </span>
                </li>
                <li className="d-inline-block me-4">
                  <span role="button">
                    <IconifyIcon icon="lucide:twitter" height="20" width="20" />
                  </span>
                </li>
                <li className="d-inline-block">
                  <span role="button">
                    <IconifyIcon icon="lucide:linkedin" height="20" width="20" />
                  </span>
                </li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default Footer;