import React, { useState } from 'react';

const CartRow = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value) || 0;
    onUpdateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    setShowConfirmDelete(true);
  };

  const confirmDelete = () => {
    onRemoveItem(item.id);
    setShowConfirmDelete(false);
  };

  const cancelDelete = () => {
    setShowConfirmDelete(false);
  };

  const subtotal = (item.price * item.quantity).toFixed(2);

  return (
    <>
      <div className="cart-row">
        <div className="remove-item">
          <button onClick={handleRemove} className="remove-btn" title="Delete Product">
            🗑️
          </button>
        </div>
        
        <div className="product-info">
          <div className="product-image">
            <img src={item.thumbnail || item.image} alt={item.title} />
          </div>
          <div className="product-name">
            {item.title}
          </div>
        </div>
        
        <div className="product-price">
          ${item.price.toFixed(2)}
        </div>
        
        <div className="product-quantity">
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={handleQuantityChange}
            className="quantity-input"
          />
        </div>
        
        <div className="product-subtotal">
          ${subtotal}
        </div>
      </div>

      {showConfirmDelete && (
        <div className="delete-confirmation-overlay">
          <div className="delete-confirmation-modal">
            <h3>Delete Product?</h3>
            <p>Are you sure you want to remove "{item.title}" from your cart?</p>
            <div className="delete-confirmation-buttons">
              <button onClick={confirmDelete} className="confirm-delete-btn">
                Yes, Delete
              </button>
              <button onClick={cancelDelete} className="cancel-delete-btn">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CartRow;
