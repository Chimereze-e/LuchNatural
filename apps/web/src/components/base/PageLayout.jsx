import CustomNavbar from './Navbar';
import Footer from './Footer';
import StorageNotice from './StorageNotice';

export default function PageLayout({ children }) {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <a href="#main" className="skip-link">Skip to main content</a>
      <StorageNotice />
      <CustomNavbar />
      <main id="main" tabIndex={-1} className="flex-grow-1">{children}</main>
      <Footer />
    </div>
  );
}
