import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';
import BusinessDetail from '../../components/base/BusinessDetail';
import EmailLink from '../../components/base/EmailLink';

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>These terms apply when you use this site or buy from LuchNatural.</p>

      <h2>Who we are</h2>
      <p>
        LuchNatural is run by <BusinessDetail field="legalName" label="Registered name" /> (CAC
        number <BusinessDetail field="registrationNumber" label="number" />), of{' '}
        <BusinessDetail field="address" label="Business address" />. Email: <EmailLink />.
      </p>

      <h2>Orders</h2>
      <p>
        You must be at least 18 to order. Your order is accepted when we confirm it by email. If we
        cannot supply an item, we will tell you and refund anything you paid for it.
      </p>

      <h2>Prices and payment</h2>
      <p>
        You pay the price displayed when you order. Any delivery charge is shown before you pay.
        Paystack processes online payments, and we do not see or store your card details.
      </p>

      <h2>Delivery</h2>
      <p><BusinessDetail field="deliveryInfo" label="Delivery areas, cost and time" /></p>

      <h2>Cancellations, returns and refunds</h2>
      <p>See our <Link to="/refunds">Refund Policy</Link>.</p>

      <h2>Using our products</h2>
      <p>
        Read the label and full ingredient list before use, especially if you have allergies or a
        skin condition. Test a small area first. Our products are cosmetics, and nothing on this
        site is medical advice.
      </p>

      <h2>Our responsibility to you</h2>
      <p>
        We are responsible for loss we cause by breaking these terms or failing to take reasonable
        care. Nothing in these terms limits any right or remedy you have under Nigerian law,
        including your rights to safe, good quality goods and to a refund.
      </p>

      <h2>Site content</h2>
      <p>
        Please do not copy the LuchNatural name, text or design for business use without our
        permission.
      </p>

      <h2>Privacy</h2>
      <p>Our <Link to="/privacy">Privacy Policy</Link> explains how we handle your data.</p>

      <h2>Law and complaints</h2>
      <p>
        Nigerian law applies to these terms. Please contact us first so we can try to put things
        right. You can also complain to the{' '}
        <a href="https://fccpc.gov.ng">Federal Competition and Consumer Protection Commission</a> or
        go to court.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. The version on this page when you order is the one that applies
        to that order.
      </p>
    </LegalPage>
  );
}
