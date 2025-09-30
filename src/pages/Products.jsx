import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../data/products";
import React, { useRef } from 'react';
import { useCart } from "../context/CartContext";

function Products() {
    const { id } = useParams();
    const { products } = useProducts();
    const { addToCart, isInCart } = useCart();
    const navigate = useNavigate();

    const product = products.find((p) => p.id === parseInt(id));
    const similarProducts = products.filter((p) => p.id !== parseInt(id));

    const carouselRef = useRef(null);
    const scrollDistance = 220;

    const scrollLeft = () => {
        if (carouselRef.current) {
            carouselRef.current.scrollLeft -= scrollDistance;
        }
    };

    const scrollRight = () => {
        if (carouselRef.current) {
            carouselRef.current.scrollLeft += scrollDistance;
        }
    };

    if (!product) {
        return <h2>Product not found</h2>;
    }
    const added = isInCart(product.id);

    return (
        <>
            <div className="product-page-header container pt-2 pb-1">
                <nav className="breadcrumb-nav">
                    <a href="#">Home</a> &gt; <a href="#">Mobiles & A...</a> &gt; <a href="#">Samsung M...</a> &gt; <span>Samsung Ga...</span>
                    <span className="share-compare">
                        <a href="#">Compare</a> | <a href="#">Share</a>
                    </span>
                </nav>
            </div>
            <hr className="mt-1 mb-0" />

            <section>
                <div className="product-page container mt-4">
                    <div className="row">
                        <div className="col-md-5 product-left">
                            <div className="product-image-wrapper text-center">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="img-fluid main-product-image"
                                />
                            </div>
                            <div className="row action-buttons g-0 mt-3">
                                <button
                                    className={`btn ${added ? "btn-secondary" : "btn-primary"} col-6`}
                                    onClick={() => addToCart(product)}
                                >
                                    {added ? "ADDED (Add Again)" : "ADD TO CART"}
                                </button>

                                <button
                                    className="btn btn-success col-6 ms-2"
                                    onClick={() => {
                                        addToCart(product);
                                        navigate("/cart");
                                    }}
                                >
                                    BUY NOW
                                </button>
                            </div>
                        </div>

                        <div className="col-md-7 product-right">
                            <h1 className="product-title">{product.name}</h1>
                            <div className="rating-assured-section">
                                <span className="rating-badge">
                                    {product.rating} ⭐
                                </span>
                                <span className="reviews-count">
                                    | {product.reviews}
                                </span>
                                <span className="assured-text ms-2">Assured</span>
                            </div>

                            <p className="extra-offer">Extra ₹35000 off</p>

                            <div className="price-section">
                                <span className="final-price">₹{product.price}</span>
                                <span className="mrp-price">₹{product.oldPrice}</span>
                                <span className="discount-percent">{product.discount} off</span>
                                <span className="info-icon">ⓘ</span>
                            </div>

                            <p className="delivery-info">+ ₹109 Protect Promise Fee <a href="#">Learn more</a></p>
                            <p className="delivery-date">Secure delivery by 28 Sep, Sunday</p>
                            <p className="emi-options">Or Pay ₹{product.price} + 100</p>

                            <h5 className="offers-heading">Available offers</h5>
                            <div className="offers-list">
                                <p className="offer-item"><span className="offer-icon"></span> Bank Offer 5% cashback on Flipkart SBI Credit Card upto ₹4,000 per calendar quarter <a href="#">T&C</a></p>
                                <p className="offer-item"><span className="offer-icon"></span> Bank Offer 5% cashback on Axis Bank Flipkart Debit Card <a href="#">T&C</a></p>
                                <p className="offer-item"><span className="offer-icon"></span> Bank Offer Flat ₹200 off on Flipkart Bajaj Finserv Insta EMI Card. Min Booking Amount: ₹20,000 <a href="#">T&C</a></p>
                                <p className="offer-item special-price-offer"><span className="offer-icon"></span> Special Price Get extra ₹35000 off <a href="#">T&C</a></p>
                                <p className="view-more-offers"><a href="#">View 7 more offers</a></p>
                            </div>

                            <div className="purchase-options mt-3">
                                <div className="option-row">
                                    <input type="radio" id="no-exchange" name="exchange-option" defaultChecked />
                                    <label htmlFor="no-exchange" className="ms-2 option-label">Buy without Exchange</label>
                                    <span className="option-price">₹{product.price}</span>
                                </div>
                                <div className="option-row mt-2 align-items-baseline">
                                    <input type="radio" id="with-exchange" name="exchange-option" />
                                    <label htmlFor="with-exchange" className="ms-2 option-label">Buy with Exchange</label>
                                    <span className="option-exchange-text">up to ₹28,900 off</span>
                                </div>
                                <div className="exchange-input-area mt-1">
                                    <input type="text" placeholder="Enter pincode to check if exchange is available" className="form-control pincode-input" />
                                </div>
                            </div>

                            <p className="warranty-info mt-3">
                                1 Year Manufacturer Warranty for Device and 6 Months for Box Accessories <a href="#">Know More</a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="similar-products-section">
                <div className="container mt-5 product-carousel-container">
                    <div className="carousel-header">
                        <h4>Similar Products</h4>
                        <div className="carousel-navigation">
                            <button className="arrow-btn left-arrow" onClick={scrollLeft}>{'<'}</button>
                            <button className="arrow-btn right-arrow" onClick={scrollRight}>{'>'}</button>
                        </div>
                    </div>

                    <div className="product-carousel-track" ref={carouselRef}>
                        {similarProducts.slice(0, 10).map((item) => (
                            <div
                                key={item.id}
                                className="product-card text-center"
                                style={{ cursor: "pointer" }}
                                onClick={() => (window.location.href = `/products/${item.id}`)}
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="img-fluid"
                                />
                                <p className="product-name-short">{item.name}</p>
                                <p className="product-price">₹{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="similar-products-section">
                <div className="container mt-5 product-carousel-container">
                    <div className="carousel-header">
                        <h4>Bought Together</h4>
                        <div className="carousel-navigation">
                            <button className="arrow-btn left-arrow" onClick={scrollLeft}>{'<'}</button>
                            <button className="arrow-btn right-arrow" onClick={scrollRight}>{'>'}</button>
                        </div>
                    </div>

                    <div className="product-carousel-track" ref={carouselRef}>
                        {similarProducts.slice(10, 16).map((item) => (
                            <div
                                key={item.id}
                                className="product-card text-center"
                                style={{ cursor: "pointer" }}
                                onClick={() => (window.location.href = `/products/${item.id}`)}
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="img-fluid"
                                />
                                <p className="product-name-short">{item.name}</p>
                                <p className="product-price">₹{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Products;