import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageLayout from '../components/base/PageLayout';

export default function NotFound() {
  return (
    <PageLayout>
      <Container className="page">
        <h1 className="page-title">Page not found</h1>
        <p>This page doesn't exist or has moved.</p>
        <Button as={Link} to="/products" variant="success">Shop Products</Button>
      </Container>
    </PageLayout>
  );
}
