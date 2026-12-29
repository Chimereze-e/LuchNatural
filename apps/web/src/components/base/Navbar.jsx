import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCart } from '../../lib/cart';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const countItems = () => getCart().reduce((total, item) => total + item.quantity, 0);

function CustomNavbar() {
  const { pathname } = useLocation();
  const [cartCount, setCartCount] = useState(countItems);

  useEffect(() => {
    const refresh = () => setCartCount(countItems());
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  const cartLabel = `${cartCount} ${cartCount === 1 ? 'item' : 'items'} in cart`;

  return (
    <Navbar expand="lg" className="site-navbar sticky-top" aria-label="Main">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="" width="60" height="60" />
          LuchNatural
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-menu" label="Menu" />
        <Navbar.Collapse id="main-menu">
          <Nav className="mx-auto">
            {links.map(({ to, label }) => {
              const current = pathname.toLowerCase() === to;
              return (
                <Nav.Link
                  key={to}
                  as={Link}
                  to={to}
                  active={current}
                  aria-current={current ? 'page' : undefined}
                >
                  {label}
                </Nav.Link>
              );
            })}
          </Nav>

          <Nav>
            <Nav.Link as={Link} to="/cart" active={false}>
              <i className="ri-shopping-cart-line" aria-hidden="true"></i> Cart
              {cartCount > 0 && <Badge bg="success" pill className="ms-2">{cartCount}</Badge>}
              <span className="visually-hidden"> {cartCount === 1 ? 'item' : 'items'}</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <span className="visually-hidden" role="status">{cartLabel}</span>
    </Navbar>
  );
}

export default CustomNavbar;
