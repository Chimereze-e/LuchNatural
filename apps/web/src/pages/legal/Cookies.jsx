import LegalPage from './LegalPage';
import EmailLink from '../../components/base/EmailLink';

export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy">
      <p>
        Cookies are small files a website saves in your browser. <strong>LuchNatural does not set
        any cookies</strong>, and we do not use analytics, advertising or social media trackers.
      </p>

      <h2>What we do store</h2>
      <p>
        We use your browser's local storage, which works in a similar way. This information stays
        on your device and is not used to track you.
      </p>
      <div className="table-responsive" tabIndex={0} role="region" aria-label="Items stored in your browser">
        <table className="table">
          <thead>
            <tr><th scope="col">Name</th><th scope="col">What it does</th><th scope="col">How long it lasts</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">cart</th>
              <td>Remembers the products and quantities in your cart</td>
              <td>Until you empty the cart or clear your browser data</td>
            </tr>
            <tr>
              <th scope="row">storage-notice-seen</th>
              <td>Remembers that you closed our privacy notice</td>
              <td>Until you clear your browser data</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to remove it</h2>
      <p>
        Empty your cart, or clear this site's data in your browser settings. If you block local
        storage, the cart will not work.
      </p>

      <h2>Payments</h2>
      <p>
        If you pay online, Paystack handles the payment and may set its own cookies for security.
        Its privacy policy applies to those.
      </p>

      <h2>If this changes</h2>
      <p>
        Before using any cookie or tracker that is not needed to run the shop, we will ask for your
        consent and update this page. Questions? Email <EmailLink />.
      </p>
    </LegalPage>
  );
}
