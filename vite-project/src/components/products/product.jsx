import React, { useState } from "react";
import ProductModal from "./ProductModal";
import "./product.css";

// Main Products Component
const Products = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleItemClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleOrderSubmit = (orderData) => {
    // This is where you would handle the logic after the modal form is submitted
    console.log("Order submitted from parent:", orderData);
  };

  return (
    <>
      <div className="product-head" id="products">
        <section className="product-section">
          <h2 className="product-h1">Our Products</h2>

          <div className="product-grid">
            {/* Product 1 */}
            <div
              className="product-item"
              onClick={() =>
                handleItemClick({
                  id: "product-item-one",
                  name: "Color Tapes",
                  description: "Vibrant and durable tapes for all your needs.",
                  image:
                    "https://placehold.co/600x600/FFC107/000000?text=Color+Tapes",
                })
              }
            >


              <div className="product-image-container" id="p-i-c-1"></div>
              <div className="product-info">
                
                <div>
                  <h3 className="product-title">Color Tapes</h3>
                  <p className="product-description">
                    Vibrant and durable tapes for all your needs.
                  </p>
                </div>
                <button
                  onClick={() =>
                    handleItemClick({
                      id: "product-item-one",
                      name: "Color Tapes",
                      description:
                        "Vibrant and durable tapes for all your needs.",
                      image:
                        "https://placehold.co/600x600/FFC107/000000?text=Color+Tapes",
                    })
                  }
                  className="order-button"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Product 2 */}
            <div
              className="product-item"
              onClick={() =>
                handleItemClick({
                  id: "product-item-two",
                  name: "Printing Tapes",
                  description: "High-quality tapes for sharp, lasting prints.",
                  image:
                    "https://placehold.co/600x600/9C27B0/FFFFFF?text=Printing+Tapes",
                })
              }
            >
              <div className="product-image-container" id="p-i-c-2"></div>
              <div className="product-info">
                <div>
                  <h3 className="product-title">Printing Tapes</h3>
                  <p className="product-description">
                    High-quality tapes, lasting prints for your branding needs
                  </p>
                </div>
                <button
                  onClick={() =>
                    handleItemClick({
                      id: "product-item-two",
                      name: "Printing Tapes",
                      description:
                        "High-quality tapes for sharp, lasting prints.",
                      image:
                        "https://placehold.co/600x600/9C27B0/FFFFFF?text=Printing+Tapes",
                    })
                  }
                  className="order-button"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Product 3 */}
            <div
              className="product-item"
              onClick={() =>
                handleItemClick({
                  id: "product-item-three",
                  name: "Clear Tapes",
                  description:
                    "Transparent and strong, perfect for a seamless finish.",
                  image:
                    "https://placehold.co/600x600/00BCD4/000000?text=Clear+Tapes",
                })
              }
            >
              <div className="product-image-container" id="p-i-c-3"></div>
              <div className="product-info">
                <div>
                  <h3 className="product-title">Clear Tapes</h3>
                  <p className="product-description">
                    Transparent and strong, perfect for a seamless finish.
                  </p>
                </div>
                <button
                  onClick={() =>
                    handleItemClick({
                      id: "product-item-three",
                      name: "Clear Tapes",
                      description:
                        "Transparent and strong, perfect for a seamless finish.",
                      image:
                        "https://placehold.co/600x600/00BCD4/000000?text=Clear+Tapes",
                    })
                  }
                  className="order-button"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Product 4 */}
            <div
              className="product-item"
              onClick={() =>
                handleItemClick({
                  id: "product-item-four",
                  name: "Specialty Tapes",
                  description:
                    "Unique tapes designed for specific, challenging applications.",
                  image:
                    "https://placehold.co/600x600/FF5722/FFFFFF?text=Specialty+Tapes",
                })
              }
            >
              <div className="product-image-container" id="p-i-c-4"></div>
              <div className="product-info">
                <div>
                  <h3 className="product-title">Specialty Tapes</h3>
                  <p className="product-description">
                    <span style={{ color: "red", fontSize: "0.875rem" }}>
                      Coming Soon...
                    </span>
                  </p>
                </div>
                <button
                  onClick={() =>
                    handleItemClick({
                      id: "product-item-four",
                      name: "Specialty Tapes",
                      description:
                        "Unique tapes designed for specific, challenging applications.",
                      image:
                        "https://placehold.co/600x600/FF5722/FFFFFF?text=Specialty+Tapes",
                    })
                  }
                  className="order-button"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {selectedProduct && (
          <ProductModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            product={selectedProduct}
            onSubmit={handleOrderSubmit}
          />
        )}
      </div>
    </>
  );
};

export default Products;
