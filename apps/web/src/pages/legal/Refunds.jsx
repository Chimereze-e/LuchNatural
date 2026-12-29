import LegalPage from './LegalPage';
import BusinessDetail from '../../components/base/BusinessDetail';
import EmailLink from '../../components/base/EmailLink';

export default function Refunds() {
  return (
    <LegalPage title="Refund Policy">
      <p>
        This policy adds to your rights under the Federal Competition and Consumer Protection Act
        2018. Nothing here takes those rights away.
      </p>

      <h2>When you can return an item for a full refund</h2>
      <ul>
        <li>It is defective or unsafe</li>
        <li>It does not match its description, or is not the type or quality you could reasonably expect</li>
        <li>You received the wrong item</li>
        <li>You told us you needed it for a particular purpose and it is unsuitable for that purpose</li>
      </ul>
      <p>
        Contact us within a reasonable time after delivery. Sooner is better, because it helps us
        find out what went wrong.
      </p>

      <h2>If you change your mind</h2>
      <p>
        <strong>Before we send your order:</strong> you can cancel it. We may deduct a reasonable
        cancellation charge that reflects our actual cost. There is no charge if you cancel because
        the person the order was for has died or been hospitalised.
      </p>
      <p>
        <strong>After delivery:</strong>{' '}
        <BusinessDetail field="changeOfMindReturns" label="Rules for unopened items" />
      </p>

      <h2>How to ask for a refund</h2>
      <ol>
        <li>Email <EmailLink /> with your name, what you ordered and what is wrong. A photo helps.</li>
        <li>We will reply with how to return the item, if a return is needed.</li>
        <li>Once we approve the refund, we will send it to the payment method you used.</li>
      </ol>
      <p>
        Cost of sending items back: <BusinessDetail field="returnDeliveryCost" label="Who pays" />
      </p>

      <h2>If a product causes a reaction</h2>
      <p>
        Stop using it, get medical advice if you need it, and email us so we can look into it.
      </p>

      <h2>If we cannot agree</h2>
      <p>
        You can complain to the{' '}
        <a href="https://fccpc.gov.ng">Federal Competition and Consumer Protection Commission</a>.
      </p>
    </LegalPage>
  );
}
