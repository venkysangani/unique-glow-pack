import React, { useState } from 'react';
import { Minus, Plus, Radius, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import './productModal.css';

// Import company logo (temporary path - replace with your actual logo)
import companyLogo from '../../assets/small.png';

// A custom message box component to replace the 'alert' function.
const MessageBox = ({ type, message, onClose }) => {
  return (
    <div className={`message-box ${type}`}>
      <span>{message}</span>
      <button onClick={onClose} className="message-close-btn">
        <X size={16} />
      </button>
    </div>
  );
};

// The Product Modal Component
const ProductModal = ({ isOpen, onClose, product, onSubmit }) => {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [customerMessage, setCustomerMessage] = useState('');
  const [message, setMessage] = useState(null);

  const handleQuantityChange = (type) => {
    setQuantity(prev => {
      if (type === 'increment') {
        return prev + 1;
      }
      return prev > 1 ? prev - 1 : 1;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: 'info', message: 'Sending your order...' });

    // IMPORTANT: Replace this with your actual Web3Forms access key
    const accessKey = "3ec2bbfe-4abd-4643-8a3e-c4535b49cdc9";
    if (accessKey === "YOUR_ACCESS_KEY_HERE") {
      setMessage({ type: 'error', message: 'Please update the access key in the code to submit.' });
      return;
    }

    const formData = new FormData();
    formData.append("access_key", accessKey);
    formData.append("name", name);
    formData.append("email", email);
    formData.append("contact", contact);
    formData.append("product_name", product.name);
    formData.append("quantity", quantity);
    formData.append("description", product.description);
    formData.append("customer_message", customerMessage);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', message: 'Your order has been submitted successfully!' });
        onSubmit({ name, email, contact, productId: product.id, quantity, customerMessage });
        setName('');
        setEmail('');
        setContact('');
        setCustomerMessage('');
        setQuantity(1);
        setTimeout(() => onClose(), 2000); // Close modal after 2 seconds
      } else {
        setMessage({ type: 'error', message: result.message || 'An unexpected error occurred.' });
      }
    } catch (error) {
      setMessage({ type: 'error', message: 'Network error. Please try again.' });
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      {message && <MessageBox type={message.type} message={message.message} onClose={() => setMessage(null)} />}
      <Dialog.Overlay className="modal-overlay" />
      <Dialog.Content className="modal-content">
        <div className="modal-inner">
          
          {/* Left Side - Product Info */}
          <div className="modal-left-section">
            {/* Company Logo */}
            <div className="company-logo-container">
              <div className="company-logo" id="company-logo-img">
                {/* Background image will be applied via CSS */}
                <img src={companyLogo}  className="company-logo" />
              </div>
              {/* Product Info */}
             <div className="product-info-section">
              <h3 className="modal-title">{product.name}</h3>
              <p className="modal-description">{product.description}</p>
            </div>

            </div>

          
            {/* Product Image */}
            <div className="modal-image-container">
              <div
                className={`modal-image ${product.id}`}
                style={{
                  backgroundImage: `url(${product.image})`, borderRadius: '10px'
                }}
              />
            </div>
          </div>


          {/* Right Side - Order Form */}
          <div className="modal-right-section">
            <div className="form-container">
              <div className="form-header">
                <h4 className="form-title">Place Your Order</h4>
                <p className="form-subtitle">Fill in your details to order this product</p>
              </div>

              <div className="form-scroll-area">
                <form onSubmit={handleSubmit} className="modal-form">
                  
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      <span className="label-text">Full Name</span>
                      <span className="required-mark">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="form-input"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      <span className="label-text">Email Address</span>
                      <span className="required-mark">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact" className="form-label">
                      <span className="label-text">Contact Number</span>
                      <span className="required-mark">*</span>
                    </label>
                    <input
                      type="tel"
                      id="contact"
                      name="contact"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="form-input"
                      placeholder="Enter your contact number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="customerMessage" className="form-label">
                      <span className="label-text">Special Requirements</span>
                      <span className="optional-mark">(Optional)</span>
                    </label>
                    <textarea
                      id="customerMessage"
                      name="customerMessage"
                      value={customerMessage}
                      onChange={(e) => setCustomerMessage(e.target.value)}
                      className="form-textarea"
                      placeholder="Any special requirements or message for your order..."
                      rows="3"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity" className="form-label">
                      <span className="label-text">Quantity</span>
                      <span className="required-mark">*</span>
                    </label>
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange('decrement')}
                        className="quantity-btn"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="quantity-input"
                        min="1"
                        max="999"
                      />
                      <button
                        type="button"
                        onClick={() => handleQuantityChange('increment')}
                        className="quantity-btn"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="submit-button">
                    <span>Place Order</span>
                  </button>
                  
                </form>
              </div>
            </div>
          </div>
        </div>

        <Dialog.Close asChild>
          <button className="modal-close-btn" aria-label="Close modal">
            <X size={20} />
          </button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default ProductModal;