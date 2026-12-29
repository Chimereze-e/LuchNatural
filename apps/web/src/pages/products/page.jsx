import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageLayout from '../../components/base/PageLayout';
import ProductCard from '../../components/base/ProductCard';
import PhotoNote from '../../components/base/PhotoNote';
import { products, categories } from '../../mocks/products';
import { addToCart } from '../../lib/cart';

const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  'price-low': (a, b) => (a.price ?? 0) - (b.price ?? 0),
  'price-high': (a, b) => (b.price ?? 0) - (a.price ?? 0),
};

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');

  const requested = searchParams.get('category');
  const selectedCategory = categories.some(({ id }) => id === requested) ? requested : 'all';

  const term = searchTerm.trim().toLowerCase();
  const filteredProducts = products
    .filter(({ category }) => selectedCategory === 'all' || category === selectedCategory)
    .filter(({ name, description }) => `${name} ${description}`.toLowerCase().includes(term))
    .sort(sorters[sortBy]);

  return (
    <PageLayout>
      <Container className="page">
        <h1 className="page-title">Our Products</h1>
        <Row>
          <Col lg={3} className="mb-4">
            <Form.Group controlId="product-search" className="filter-group">
              <Form.Label>Search products</Form.Label>
              <Form.Control
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form.Group>

            <div className="filter-group" role="group" aria-labelledby="category-label">
              <p id="category-label" className="form-label">Categories</p>
              {categories.map(({ id, name, count }) => (
                <Button
                  key={id}
                  variant="link"
                  className={`filter-option ${selectedCategory === id ? 'active' : ''}`}
                  aria-pressed={selectedCategory === id}
                  onClick={() => setSearchParams(id === 'all' ? {} : { category: id })}
                >
                  <span>{name}</span>
                  <span>{count}</span>
                </Button>
              ))}
            </div>

            <Form.Group controlId="product-sort" className="filter-group">
              <Form.Label>Sort by</Form.Label>
              <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="name">Name A-Z</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col lg={9}>
            <h2 className="visually-hidden">Product list</h2>
            <p role="status">
              Showing {filteredProducts.length} of {products.length} products
            </p>
            {filteredProducts.length === 0 && <p>Try a different search or category.</p>}
            <Row className="gx-4 gy-5">
              {filteredProducts.map(product => (
                <Col key={product.id} lg={4} sm={6}>
                  <ProductCard product={product} onAddToCart={addToCart} />
                </Col>
              ))}
            </Row>
            <PhotoNote />
          </Col>
        </Row>
      </Container>
    </PageLayout>
  );
}

export default Products;
