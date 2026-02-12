import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    const handleIncrease = () => {
        updateQuantity(item.id, item.quantity + 1);
    };

    const handleDecrease = () => {
        updateQuantity(item.id, item.quantity - 1);
    };

    const handleRemove = () => {
        removeFromCart(item.id);
    };

    const itemTotal = item.price * item.quantity;

    return (
        <div className="cart-item">
            <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
            />

            <div className="cart-item-details">
                <h4 className="cart-item-name">{item.name}</h4>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>

                <div className="cart-item-footer">
                    <div className="quantity-controls">
                        <button
                            className="quantity-btn"
                            onClick={handleDecrease}
                            aria-label="Decrease quantity"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                            className="quantity-btn"
                            onClick={handleIncrease}
                            aria-label="Increase quantity"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                    </div>

                    <div className="cart-item-total">
                        ${itemTotal.toFixed(2)}
                    </div>
                </div>
            </div>

            <button
                className="remove-btn"
                onClick={handleRemove}
                aria-label="Remove item from cart"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    );
};

export default CartItem;
