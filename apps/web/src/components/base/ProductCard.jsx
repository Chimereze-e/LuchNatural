import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/money';

function ProductCard({ product, onAddToCart, showAddToCart = true }) {
  const hasPrice = product.price !== null;

  return (
    <article className="product-card">
      <div className="product-card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <h3 className="product-card-name">{product.name}</h3>
      <p className="product-card-text">{product.description}</p>

      <div className="product-card-buy">
        <span className={hasPrice ? 'product-card-price' : undefined}>
          {hasPrice ? formatPrice(product.price) : 'Price coming soon'}
        </span>
        {!hasPrice && (
          <Link to="/contact" aria-label={`Ask us about ${product.name}`}>Ask us</Link>
        )}
        {hasPrice && showAddToCart && (
          <Button
            variant="outline-success"
            onClick={() => onAddToCart?.(product)}
            aria-label={`Add to Cart: ${product.name}`}
          >
            Add to Cart
          </Button>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
