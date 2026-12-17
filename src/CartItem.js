import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => {
      const unitPrice = parseFloat(item.cost.substring(1));
      return total + unitPrice * item.quantity;
    }, 0).toFixed(2);
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = (e) => {
    alert('Functionality to be added for future reference: Coming Soon!');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    const unitPrice = parseFloat(item.cost.substring(1));
    return (unitPrice * item.quantity).toFixed(2);
  };

  return (
    <div className="cart-container" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <h2 style={{ color: 'black', marginBottom: '20px' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div>
        {cart.map(item => (
          <div className="cart-item" key={item.name} style={{ display: 'flex', border: '1px solid #ccc', borderRadius: '8px', padding: '15px', marginBottom: '15px', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff' }}>
            <img className="cart-item-image" src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '6px' }} />
            <div className="cart-item-details" style={{ flex: 1, marginLeft: '20px', textAlign: 'left' }}>
              <div className="cart-item-name" style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{item.name}</div>
              <div className="cart-item-cost" style={{ color: '#555', margin: '5px 0' }}>Unit Price: {item.cost}</div>
              <div className="cart-item-quantity" style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
                <button 
                  className="cart-item-button cart-item-button-dec" 
                  onClick={() => handleDecrement(item)}
                  style={{ padding: '5px 12px', fontSize: '1rem', cursor: 'pointer' }}
                >-</button>
                <span className="cart-item-quantity-value" style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                <button 
                  className="cart-item-button cart-item-button-inc" 
                  onClick={() => handleIncrement(item)}
                  style={{ padding: '5px 12px', fontSize: '1rem', cursor: 'pointer' }}
                >+</button>
              </div>
              <div className="cart-item-total" style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                Total: ${calculateTotalCost(item)}
              </div>
              <button 
                className="cart-item-delete" 
                onClick={() => handleRemove(item)}
                style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '4px', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="continue_shopping_btn" style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button 
          className="get-started-button" 
          onClick={(e) => handleContinueShopping(e)}
          style={{ marginTop: 0 }}
        >
          Continue Shopping
        </button>
        <button 
          className="get-started-button" 
          onClick={(e) => handleCheckoutShopping(e)}
          style={{ marginTop: 0, backgroundColor: '#2196F3' }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
