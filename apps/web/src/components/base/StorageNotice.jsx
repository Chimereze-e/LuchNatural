import { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const KEY = 'storage-notice-seen';

export default function StorageNotice() {
  const [visible, setVisible] = useState(() => !localStorage.getItem(KEY));

  if (!visible) return null;

  const dismiss = () => {
    localStorage.setItem(KEY, '1');
    setVisible(false);
  };

  return (
    <section className="storage-notice" aria-label="Privacy and cookie notice">
      <Container>
        <p>
          We don't use tracking or advertising cookies. LuchNatural only saves your cart in this
          browser so it works. See our <Link to="/cookies">Cookie Policy</Link> and{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
        <Button variant="light" size="sm" onClick={dismiss}>Close notice</Button>
      </Container>
    </section>
  );
}
