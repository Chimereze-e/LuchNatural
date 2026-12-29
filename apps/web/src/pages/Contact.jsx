import { useState } from 'react';
import { Container, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageLayout from '../components/base/PageLayout';
import BusinessDetail from '../components/base/BusinessDetail';
import EmailLink from '../components/base/EmailLink';
import PhotoNote from '../components/base/PhotoNote';
import { business } from '../config/business';

const topics = ['A product', 'An order', 'A return or refund', 'Something else'];

const details = [
  { icon: 'ri-map-pin-2-fill', title: 'Address', content: <BusinessDetail field="address" label="Business address" /> },
  { icon: 'ri-phone-fill', title: 'Phone', content: <BusinessDetail field="phone" label="Phone number" /> },
  { icon: 'ri-mail-fill', title: 'Email', content: <EmailLink /> },
  ...(business.openingHours
    ? [{ icon: 'ri-time-fill', title: 'Opening hours', content: business.openingHours }]
    : []),
];

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState('');

  // There is no server for messages yet, so this opens WhatsApp, or the visitor's
  // email app until a WhatsApp number is added to config/business.js.
  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = business.whatsapp
      ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`${topic}: ${message}`)}`
      : `mailto:${business.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <PageLayout>
      <Container className="page">
        <div className="contact-panel">
          <div className="contact-info">
            <h1>Contact Us</h1>
            <p>Questions about a product, an order or a return? We're happy to help.</p>
            <ul>
              {details.map(({ icon, title, content }) => (
                <li key={title}>
                  <i className={icon} aria-hidden="true"></i>
                  <div>
                    <strong>{title}</strong>
                    <br />
                    {content}
                  </div>
                </li>
              ))}
            </ul>
            <img
              src={`${import.meta.env.BASE_URL}images/cream-texture.jpg`}
              alt=""
            />
          </div>

          <Form onSubmit={handleSubmit} className="contact-form">
            <h2>How can we help?</h2>
            <Form.Group controlId="contact-topic" className="mb-3">
              <Form.Label>I need help with</Form.Label>
              <Form.Select value={topic} onChange={(e) => setTopic(e.target.value)}>
                {topics.map(option => <option key={option}>{option}</option>)}
              </Form.Select>
            </Form.Group>
            <Form.Group controlId="contact-message" className="mb-3">
              <Form.Label>Your message</Form.Label>
              <Form.Control
                as="textarea"
                rows={7}
                placeholder="Hi, I'd like to know..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </Form.Group>
            <Button type="submit" variant="success" size="lg">
              {business.whatsapp ? 'Send on WhatsApp' : 'Send by Email'}
            </Button>
            <p className="contact-help">
              {business.whatsapp
                ? 'This opens WhatsApp with your message ready to send.'
                : <>This opens your email app. If nothing opens, write to <EmailLink />.</>}{' '}
              See our <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </Form>
        </div>
        <PhotoNote />
      </Container>
    </PageLayout>
  );
}
