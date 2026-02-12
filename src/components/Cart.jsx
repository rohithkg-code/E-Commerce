import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import './Cart.css';

const Cart = () => {
    const { cartItems, isCartOpen, toggleCart, cartTotal, cartCount } = useCart();

    // Prevent body scroll when cart is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    return (
        <>
            <div className="cart-overlay" onClick={toggleCart} />

            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2 className="cart-title">
                        Shopping Cart
                        {cartCount > 0 && (
                            <span className="cart-count">({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
                        )}
                    </h2>
                    <button
                        className="cart-close-btn"
                        onClick={toggleCart}
                        aria-label="Close cart"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="cart-empty">
                        <svg className="cart-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        <h3 className="cart-empty-title">Your cart is empty</h3>
                        <p className="cart-empty-text">Add some products to get started!</p>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cartItems.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>

                        <div className="cart-summary">
                            <div className="cart-summary-row">
                                <span className="cart-summary-label">Subtotal</span>
                                <span className="cart-summary-value">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="cart-summary-row cart-total-row">
                                <span className="cart-total-label">Total</span>
                                <span className="cart-total-value">${cartTotal.toFixed(2)}</span>
                            </div>
                            <button className="checkout-btn">
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default Cart;
