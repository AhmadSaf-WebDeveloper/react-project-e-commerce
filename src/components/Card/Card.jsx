import './Card.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { addToCart } from '../../Utils/cartUtils';
function Card({ id, image, imageAlt, inStock = false, title, specs = [], price = 0, description, model }) //destructuring in the parameter
{
    return (
        <article className="product-card transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
            <Link className="product-card__media group cursor-pointer"
                state={{ title, specs, price, description, model, image, imageAlt }}
                to="/productdetail">
                <span className={`stock-badge ${inStock ? 'in-stock' : 'out-of-stock'}`}>
                    {inStock ? 'In Stock' : 'Sold-out'}</span>
                <img src={image} alt={imageAlt} className="transition-transform duration-300 ease-out group-hover:scale-105" />
            </Link>
            <div className="product-card__body">
                <h3 className="product-card__title">{title}</h3>
                <ul className="product-card__specs">
                    {specs.filter((spec) => spec.trim() !== '')
                        .map((spec) => (
                            <li key={spec}>{spec}</li>
                        ))}
                </ul>
                <p className="product-card__price">${price.toFixed(2)}</p>
                <button className="add-to-cart-btn" type="button" disabled={!inStock}
                    onClick={(e) => {
                        e.stopPropagation();
                        addToCart(id)
                    }}>
                    Add to Cart
                </button>
            </div>
        </article >
    );
}
export default Card;
