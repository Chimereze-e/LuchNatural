import NotFound from "../pages/NotFound.jsx";
import Home from "../pages/home/page.jsx";
import Products from "../pages/products/page.jsx";
import Cart from "../pages/cart/page.jsx";
import Checkout from "../pages/checkout/page.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Privacy from "../pages/legal/Privacy.jsx";
import Terms from "../pages/legal/Terms.jsx";
import Cookies from "../pages/legal/Cookies.jsx";
import Refunds from "../pages/legal/Refunds.jsx";

const routes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/products",
    element: <Products />,
  },
  {
    path: "/About",
    element: <About />,
  },
  {
    path: "/Contact",
    element: <Contact />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/checkout",
    element: <Checkout />,
  },
  {
    path: "/privacy",
    element: <Privacy />,
  },
  {
    path: "/terms",
    element: <Terms />,
  },
  {
    path: "/cookies",
    element: <Cookies />,
  },
  {
    path: "/refunds",
    element: <Refunds />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes; 