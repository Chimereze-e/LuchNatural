import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/base/PageLayout';
import ProductCard from '../../components/base/ProductCard';
import PhotoNote from '../../components/base/PhotoNote';
import { products } from '../../mocks/products';
import { addToCart } from '../../lib/cart';

const HERO_IMAGE = `${import.meta.env.BASE_URL}images/hero.jpg`;

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <PageLayout>
      {/* Hero: the photo fades into the page colour instead of ending on a line */}
      <section className="hero">
        <div
          className="hero-photo"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          aria-hidden="true"
        ></div>
        <Container className="hero-content">
          <h1>The right ritual for your skin</h1>
          <p>Meet the LuchNatural range: a cleanser, a toner, a cream and an oil.</p>
          <div className="d-flex flex-wrap gap-3">
            <Button as={Link} to="/products" variant="success" size="lg">
              Shop Products
            </Button>
            <Button as={Link} to="/about" variant="link" size="lg" className="hero-link">
              About LuchNatural
            </Button>
          </div>
        </Container>
        <p className="hero-note">Illustrative photo, not our actual products</p>
      </section>

      <section className="home-section">
        <Container>
          <div className="section-intro">
            <h2>Nourish your skin</h2>
            <Link to="/products">View all products</Link>
          </div>
          <Row className="staggered gx-4 gx-xl-5 gy-5">
            {featuredProducts.map(product => (
              <Col key={product.id} lg={3} sm={6}>
                <ProductCard product={product} onAddToCart={addToCart} />
              </Col>
            ))}
          </Row>
          <PhotoNote />
        </Container>
      </section>

      {/* Shares the footer's colour so the page ends in one piece */}
      <section className="closing">
        <Container>
          <h2>Questions before you buy?</h2>
          <p>Ask us about ingredients, orders or delivery.</p>
          <Button as={Link} to="/contact" variant="light">Contact Us</Button>
        </Container>
      </section>
    </PageLayout>
  );
}
