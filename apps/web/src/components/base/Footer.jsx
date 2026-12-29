import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { business } from '../../config/business';
import BusinessDetail from './BusinessDetail';
import EmailLink from './EmailLink';

const groups = [
  {
    title: 'Shop',
    links: [
      ['/products', 'All products'],
      ['/products?category=cleansers', 'Cleansers'],
      ['/products?category=toners', 'Toners'],
      ['/products?category=moisturizers', 'Moisturizers'],
      ['/products?category=oils', 'Oils'],
    ],
  },
  {
    title: 'Help and policies',
    links: [
      ['/about', 'About'],
      ['/contact', 'Contact'],
      ['/refunds', 'Refund Policy'],
      ['/terms', 'Terms and Conditions'],
      ['/privacy', 'Privacy Policy'],
      ['/cookies', 'Cookie Policy'],
    ],
  },
];

function Footer() {
  const social = Object.entries(business.social).filter(([, url]) => url);

  return (
    <footer className="site-footer py-5">
      <Container>
        <Row className="gy-4">
          <Col lg={5}>
            <p className="brand mb-2">{business.tradingName}</p>
            <address>
              <BusinessDetail field="legalName" label="Registered name" /><br />
              CAC number: <BusinessDetail field="registrationNumber" label="number" /><br />
              <BusinessDetail field="address" label="Business address" /><br />
              <EmailLink />
            </address>
            {social.map(([name, url]) => (
              <a key={name} href={url} className="me-3">{name}</a>
            ))}
          </Col>

          {groups.map(({ title, links }) => (
            <Col key={title} sm={6} lg={3}>
              <h2 className="h6">{title}</h2>
              <ul>
                {links.map(([to, label]) => (
                  <li key={to}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>

        <p className="site-footer-end">© {new Date().getFullYear()} {business.tradingName}</p>
      </Container>
    </footer>
  );
}

export default Footer;
