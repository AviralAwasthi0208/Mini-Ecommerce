import React from 'react';
export default function Cart({ items = [], onRemove, onUpdateQuantity }) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section">
      <h3>Your Cart</h3>

      {items.length === 0 ? (
        <p className="empty-cart-msg">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.thumbnail} alt={item.title} />

                <div className="cart-item-details">
                  <h4>{item.title}</h4>
                  <p>${(item.price * item.quantity).toFixed(2)}</p>

                  <div className="quantity-controls">
                    <button onClick={() => onUpdateQuantity(item.id, -1)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => onRemove(item.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Total items:</span>
              <span>{totalItems}</span>
            </div>
            <div className="summary-row total">
              <span>Total price:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
