import React, { useState } from 'react';
import './ProductList.css';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Calculate total items in cart dynamically
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Check if item is already in cart to disable button
  const isItemInCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image: "https://pixabay.com",
          description: "Produces oxygen at night, improving air quality.",
          cost: "$15"
        },
        {
          name: "Spider Plant",
          image: "https://pixabay.com",
          description: "Filters formaldehyde and xylene from the air.",
          cost: "$12"
        },
        {
          name: "Peace Lily",
          image: "https://pixabay.com",
          description: "Removes mold spores and purifies the air.",
          cost: "$18"
        },
        {
          name: "Boston Fern",
          image: "https://pixabay.com",
          description: "Adds humidity to the air and removes toxins.",
          cost: "$20"
        },
        {
          name: "Rubber Plant",
          image: "https://pixabay.com",
          description: "Easy to care for and effective at removing toxins.",
          cost: "$17"
        },
        {
          name: "Aloe Vera",
          image: "https://pixabay.com",
          description: "Purifies the air and has healing properties for skin.",
          cost: "$14"
        }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        {
          name: "Lavender",
          image: "https://unsplash.com",
          description: "Calming scent, used in aromatherapy.",
          cost: "$20"
        },
        {
          name: "Jasmine",
          image: "https://unsplash.com",
          description: "Sweet fragrance, promotes relaxation.",
          cost: "$18"
        },
        {
          name: "Rosemary",
          image: "https://pixabay.com",
          description: "Invigorating scent, often used in cooking.",
          cost: "$15"
        },
        {
          name: "Mint",
          image: "https://pixabay.com",
          description: "Refreshing aroma, used in teas and culinary dishes.",
          cost: "$12"
        },
        {
          name: "Lemon Balm",
          image: "https://pixabay.com",
          description: "Citrusy scent, relieves stress and promotes sleep.",
          cost: "$14"
        },
        {
          name: "Hyacinth",
          image: "https://pixabay.com",
          description: "Beautiful flowering plant known for its fragrant blooms.",
          cost: "$22"
        }
      ]
    },
    {
      category: "Low Maintenance Plants",
      plants: [
        {
          name: "ZZ Plant",
          image: "https://unsplash.com",
          description: "Thrives in low light and requires minimal watering.",
          cost: "$25"
        },
        {
          name: "Pothos",
          image: "https://pixabay.com",
          description: "Tolerates neglect and can grow in various conditions.",
          cost: "$10"
        },
        {
          name: "Cast Iron Plant",
          image: "https://pixabay.com",
          description: "Hardy plant that tolerates low light and neglect.",
          cost: "$20"
        },
        {
          name: "Succulents",
          image: "https://pixabay.com",
          description: "Drought-tolerant plants with unique shapes and colors.",
          cost: "$18"
        },
        {
          name: "Aglaonema",
          image: "https://pixabay.com",
          description: "Requires minimal care and adds color to indoor spaces.",
          cost: "$22"
        },
        {
          name: "Jade Plant",
          image: "https://pixabay.com",
          description: "Resilient succulent that stores water in its thick leaves.",
          cost: "$16"
        }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar appears on both Product Listing and Cart pages */}
      <div className="navbar" style={{ backgroundColor: '#4CAF50', color: '#fff', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="tag">
          <div className="luxury">
            <a href="/" onClick={handleHomeClick} style={{ textDecoration: 'none', color: 'white' }}>
              <h3>Paradise Nursery</h3>
              <i>Where Green Meets Serenity</i>
            </a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <a href="#" onClick={handleHomeClick} style={{ color: 'white', fontSize: '20px', textDecoration: 'none' }}>Home</a>
          <a href="#" onClick={handlePlantsClick} style={{ color: 'white', fontSize: '20px', textDecoration: 'none' }}>Plants</a>
          <a href="#" onClick={handleCartClick} style={{ color: 'white', fontSize: '20px', textDecoration: 'none', position: 'relative' }}>
            <svg xmlns="http://w3.org" viewBox="0 0 256 256" height="40" width="40">
              <rect width="156" height="156" fill="none"></rect>
              <circle cx="80" cy="216" r="12" fill="white"></circle>
              <circle cx="184" cy="216" r="12" fill="white"></circle>
              <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" fill="none" stroke="#faf9f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12"></path>
            </svg>
            <span style={{ position: 'absolute', top: '8px', right: '14px', fontSize: '14px', fontWeight: 'bold' }}>
              {totalCartItems}
            </span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj, index) => (
            <div key={index}>
              <h1 style={{ textAlign: 'center', margin: '30px 0' }}>{categoryObj.category}</h1>
              <div className="product-list" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', padding: '0 20px' }}>
                {categoryObj.plants.map((plant, plantIndex) => {
                  const added = isItemInCart(plant.name);
                  return (
                    <div className="product-card" key={plantIndex} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', width: '300px', textAlign: 'center' }}>
                      <div className="product-title" style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '10px' }}>{plant.name}</div>
                      <img className="product-image" src={plant.image} alt={plant.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div className="product-price" style={{ color: '#e74c3c', fontWeight: 'bold', margin: '10px 0' }}>{plant.cost}</div>
                      <div className="product-description" style={{ fontSize: '0.9rem', color: '#555', marginBottom: '15px' }}>{plant.description}</div>
                      <button
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                        style={{
                          padding: '10px 20px',
                          backgroundColor: added ? '#888' : '#4CAF50',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: added ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
