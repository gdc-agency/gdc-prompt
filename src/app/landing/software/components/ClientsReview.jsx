import IconifyIcon from '@/components/wrappers/IconifyIcon';
import clsx from 'clsx';
import { Col, Container, Row } from 'react-bootstrap';

// images
import amazon from '@/assets/images/brands/amazon.svg';
import google from '@/assets/images/brands/google.svg';
import paypal from '@/assets/images/brands/paypal.svg';
import spotify from '@/assets/images/brands/spotify.svg';
import shopify from '@/assets/images/brands/shopify.svg';
import Image from 'next/image';
const brands = [amazon, google, paypal, spotify, shopify];
const ClientsReview = () => {
  return <section className="pt-8 pt-sm-10 pb-lg-5 pb-4">
      <Container>
        <Row>
          <Col lg={8}>
            <h4 className="fw-medium pb-3 mt-0">Join 10,000+ other companies who are using Prompt</h4>
            <ul className="list-inline mt-3 mb-4 mb-lg-0">
              {(brands || []).map((image, idx) => {
              return <li className="list-inline-item me-4 mb-2" key={idx}>
                    <Image src={image} alt="brand" height="32" />
                  </li>;
            })}
            </ul>
          </Col>
          <Col lg={4} className="text-lg-end">
            <h4 className="fw-normal pb-3 mt-0">
              Score 9.5 out of 10 on&nbsp;
              <Image src="" alt="image" className="img-fluid d-inline-block" />
            </h4>
            <ul className="list-inline">
              {Array.from(new Array(Math.floor(5))).map((_val, idx) => <li className={clsx('list-inline-item bg-success rounded p-2', {
              'me-2': Array.from(new Array(Math.floor(5))).length - 1 != idx
            })} key={idx}>
                  <IconifyIcon style={{
                height: 24,
                width: 24
              }} className="text-white" icon="lucide:star" />
                </li>)}
            </ul>
          </Col>
        </Row>
      </Container>
    </section>;
};
export default ClientsReview;