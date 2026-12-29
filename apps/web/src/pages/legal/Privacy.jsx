import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';
import BusinessDetail from '../../components/base/BusinessDetail';
import EmailLink from '../../components/base/EmailLink';

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what personal data LuchNatural collects, why, and the rights you
        have under the Nigeria Data Protection Act 2023.
      </p>

      <h2>Who is responsible for your data</h2>
      <p>
        <BusinessDetail field="legalName" label="Registered name" />, trading as LuchNatural, of{' '}
        <BusinessDetail field="address" label="Business address" />. For any privacy question or
        request, email <EmailLink />.
      </p>

      <h2>What we collect and why</h2>
      <ul>
        <li>
          <strong>Your name, email and delivery address</strong>, to process your order, deliver
          it and contact you about it. We need these to carry out our contract with you.
        </li>
        <li>
          <strong>Your phone number, if you give it</strong>, only so we or the courier can reach
          you about a delivery. You can leave it out.
        </li>
        <li>
          <strong>What you ordered and paid</strong>, to handle refunds and to keep the business
          and tax records the law requires.
        </li>
        <li>
          <strong>Emails you send us</strong>, to answer you. We rely on our legitimate interest
          in responding to customers.
        </li>
      </ul>
      <p>
        We do not ask for or store your card details. We do not use analytics or advertising
        trackers, make automated decisions about you, or sell your data.
      </p>

      <h2>Who we share it with</h2>
      <p>Only those who need it to complete your order or run this site:</p>
      <ul>
        <li>Paystack, which processes online payments and collects your payment details itself</li>
        <li>The courier delivering your order</li>
        <li>Our hosting provider: <BusinessDetail field="hostingProvider" label="Provider and country" /></li>
        <li>Public authorities, where the law requires it</li>
      </ul>
      <p>
        If a provider handles your data outside Nigeria, we will only use one that protects it as
        Nigerian law requires.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep order details while we complete your order and handle any return or complaint, and
        then only as long as tax, accounting or other laws require. We delete other messages once
        they are no longer needed.
      </p>

      <h2>Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what data we hold about you and give you a copy</li>
        <li>correct data that is wrong or incomplete</li>
        <li>delete data we no longer have a legal reason to keep</li>
        <li>restrict or stop a particular use of your data</li>
        <li>send your data to you or another company in a common format</li>
      </ul>
      <p>
        Where we rely on your consent, you can withdraw it at any time. Email <EmailLink /> to use
        any of these rights. You can also complain to the{' '}
        <a href="https://ndpc.gov.ng">Nigeria Data Protection Commission</a>.
      </p>

      <h2>Security</h2>
      <p>
        We limit who can see customer data. No website is completely secure, but if a breach puts
        you at high risk we will tell you immediately and report it to the Commission as the law
        requires.
      </p>

      <h2>Children</h2>
      <p>
        This shop is for adults. If you are under 18, ask a parent or guardian to order for you.
      </p>

      <h2>Cookies and changes</h2>
      <p>
        Our <Link to="/cookies">Cookie Policy</Link> explains what is stored in your browser. If we
        change this policy, we will update the date above, and tell you directly if the change
        significantly affects you.
      </p>
    </LegalPage>
  );
}
