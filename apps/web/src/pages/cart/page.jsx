import { Container, Row, Col, Card, Button, Table, Form } from 'react-bootstrap';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/base/PageLayout';
import { getCart, saveCart, getCartTotal } from '../../lib/cart';
import { formatPrice } from '../../lib/money';

function Cart() {
  const [cartItems, setCartItems] = useState(getCart);

  const updateCart = (items) => {
    setCartItems(items);
    saveCart(items);
  };

  const updateQuantity = (id, quantity) => {
    if (!(quantity >= 1)) return;
    updateCart(cartItems.map(item => (item.id === id ? { ...item, quantity } : item)));
  };

  const removeItem = (id) => {
    updateCart(cartItems.filter(item => item.id !== id));
    // The button that had focus is gone, so keep keyboard users on the page
    document.getElementById('main')?.focus();
  };

  if (cartItems.length === 0) {
    return (
      <PageLayout>
        <Container className="page-text">
          <h1 className="page-title">Your cart is empty</h1>
          <p>You haven't added anything yet.</p>
          <Button as={Link} to="/products" variant="success">Shop Products</Button>
        </Container>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <Container className="page">
        <h1 className="page-title">Shopping Cart</h1>
        <Row className="gy-4">
          <Col lg={8}>
            <Card>
              <Card.Body>
                <Table responsive className="mb-3 align-middle">
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col">Quantity</th>
                      <th scope="col" className="text-end">Price</th>
                      <th scope="col" className="text-end">Total</th>
                      <th scope="col"><span className="visually-hidden">Remove</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => (
                      <tr key={item.id}>
                        <th scope="row" className="fw-normal">
                          <div className="d-flex align-items-center">
                            <img
                              src={item.image}
                              alt=""
                              className="me-3 rounded"
                              style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                            />
                            {item.name}
                          </div>
                        </th>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <Button
                              variant="outline-success"
                              size="sm"
                              disabled={item.quantity === 1}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label={`Reduce quantity of ${item.name}`}
                            >
                              <i className="ri-subtract-line" aria-hidden="true"></i>
                            </Button>
                            <Form.Control
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                              className="text-center"
                              style={{ width: '70px' }}
                              aria-label={`Quantity of ${item.name}`}
                            />
                            <Button
                              variant="outline-success"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <i className="ri-add-line" aria-hidden="true"></i>
                            </Button>
                          </div>
                        </td>
                        <td className="text-end">{formatPrice(item.price)}</td>
                        <td className="text-end fw-bold">{formatPrice(item.price * item.quantity)}</td>
                        <td className="text-end">
                          <Button
                            variant="link"
                            className="text-danger p-1"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                <Button variant="link" className="text-danger p-0" onClick={() => updateCart([])}>
                  Empty Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card>
              <Card.Body>
                <h2 className="h5 mb-3">Order summary</h2>
                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery</span>
                  <span>To be confirmed</span>
                </div>
                <div className="d-flex justify-content-between mb-3 fw-bold">
                  <span>Items total</span>
                  <span>{formatPrice(getCartTotal(cartItems))}</span>
                </div>
                <Button as={Link} to="/checkout" variant="success" size="lg" className="w-100 mb-3">
                  Go to Checkout
                </Button>
                <Button as={Link} to="/products" variant="outline-success" className="w-100">
                  Continue Shopping
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </PageLayout>
  );
}

export default Cart;
