import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageLayout from '../../components/base/PageLayout';
import { getCart, getCartTotal } from '../../lib/cart';
import { formatPrice } from '../../lib/money';

// Only what is needed to deliver an order. Card details must never be collected
// here: Paystack's own form will do that.
const fields = [
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', md: 12 },
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', md: 6 },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', md: 6 },
  { name: 'address', label: 'Delivery address', autoComplete: 'street-address', md: 12 },
  { name: 'city', label: 'City', autoComplete: 'address-level2', md: 6 },
  { name: 'state', label: 'State', autoComplete: 'address-level1', md: 6 },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', md: 12, optional: true },
];

const emptyForm = Object.fromEntries(fields.map(({ name }) => [name, '']));

function Checkout() {
  const [cartItems] = useState(getCart);
  const [formData, setFormData] = useState(emptyForm);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const resultHeading = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (cartItems.length === 0) navigate('/cart', { replace: true });
  }, [cartItems, navigate]);

  useEffect(() => {
    if (submitted) resultHeading.current?.focus();
  }, [submitted]);

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Payment is not connected yet, so this must not claim that an order was placed.
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData(emptyForm);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PageLayout>
        <Container className="page-text">
          <h1 className="page-title" tabIndex={-1} ref={resultHeading}>Test checkout complete</h1>
          <p>
            Online ordering isn't open yet. No order was placed, no payment was taken, and the
            details you entered were not sent or saved.
          </p>
          <Button as={Link} to="/products" variant="success">Back to Products</Button>
        </Container>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <Container className="page">
        <h1 className="page-title">Checkout</h1>
        <Alert variant="warning">
          Online ordering isn't open yet. This is a test checkout: no payment will be taken.
        </Alert>

        <Form onSubmit={handleSubmit}>
          <Row className="gy-4">
            <Col lg={8}>
              <Card>
                <Card.Body>
                  <h2 className="h5 mb-3">Contact and delivery</h2>
                  <p>All fields are required unless marked optional.</p>
                  <Row>
                    {fields.map(({ name, label, type = 'text', autoComplete, md, optional }) => (
                      <Col key={name} md={md} className="mb-3">
                        <Form.Group controlId={`checkout-${name}`}>
                          <Form.Label>{label}{optional && ' (optional)'}</Form.Label>
                          <Form.Control
                            type={type}
                            name={name}
                            autoComplete={autoComplete}
                            value={formData[name]}
                            onChange={handleInputChange}
                            required={!optional}
                            aria-describedby={optional ? `checkout-${name}-help` : undefined}
                          />
                          {optional && (
                            <Form.Text id={`checkout-${name}-help`}>
                              Only used to reach you about your delivery.
                            </Form.Text>
                          )}
                        </Form.Group>
                      </Col>
                    ))}
                  </Row>
                  <p className="mb-0">
                    We use these details to process and deliver your order. See our{' '}
                    <Link to="/privacy">Privacy Policy</Link>.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4}>
              <Card>
                <Card.Body>
                  <h2 className="h5 mb-3">Order summary</h2>
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex align-items-center mb-3">
                      <img
                        src={item.image}
                        alt=""
                        className="me-3 rounded"
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1">
                        {item.name}<br />
                        <small>Quantity: {item.quantity}</small>
                      </div>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  <hr />
                  <div className="d-flex justify-content-between mb-2">
                    <span>Delivery</span>
                    <span>To be confirmed</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3 fw-bold fs-5">
                    <span>Items total</span>
                    <span>{formatPrice(getCartTotal(cartItems))}</span>
                  </div>

                  <Form.Check id="checkout-agree" className="mb-3">
                    <Form.Check.Input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                    />
                    <Form.Check.Label>
                      I agree to the <Link to="/terms">Terms and Conditions</Link> and{' '}
                      <Link to="/refunds">Refund Policy</Link>
                    </Form.Check.Label>
                  </Form.Check>

                  <Button type="submit" variant="success" size="lg" className="w-100">
                    Place Test Order
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Form>
      </Container>
    </PageLayout>
  );
}

export default Checkout;
