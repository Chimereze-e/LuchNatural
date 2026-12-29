import { Container } from 'react-bootstrap';
import PageLayout from '../../components/base/PageLayout';
import { policiesUpdated } from '../../config/business';

export default function LegalPage({ title, children }) {
  return (
    <PageLayout>
      <Container className="page-text">
        <h1 className="page-title">{title}</h1>
        <p>Last updated: {policiesUpdated}</p>
        {children}
      </Container>
    </PageLayout>
  );
}
