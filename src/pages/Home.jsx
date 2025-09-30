import { useProducts } from "../data/products.jsx";
import BannerImg from '../assets/banners/sideb.webp';
import b1 from '../assets/banners/b1.webp';
import b2 from '../assets/banners/b2.webp';
import b3 from '../assets/banners/b3.webp';
import Category from "../components/category.jsx";
import OfferCarousel from "../components/OfferCarousel.jsx";
import { useNavigate } from "react-router-dom";
function Home() {
    const { products } = useProducts();
    const product = products.slice(0, 5);
    const appiliance = products.slice(6, 11);
    const navigate = useNavigate();
    return (
        <>
            <Category />
            <OfferCarousel />
            <section className="home-bestdeals  mt-4">
                <h3>Best deals on smartphones</h3>
                <div className="home-row">

                    {/* 5 Products */}
                    {product.map((item) => (
                        <div className="home-item" key={item.id} onClick={() => navigate(`/products/${item.id}`)}
                            style={{ cursor: "pointer" }}>
                            <img src={item.image} alt={item.name} className="home-img" />
                            <p className="home-name">{item.name}</p>
                            <p className="home-price">
                                From <strong>₹{item.price}</strong>
                            </p>
                        </div>
                    ))}

                    {/* Banner (no background/border) */}
                    <div className="home-item banner">
                        <img src={BannerImg} alt="Home Banner" />
                    </div>

                </div>
            </section>
            <section className="home-banner-3  ">

                <div className="row">
                    <img src={b1} alt="" className="col-4" />
                    <img src={b2} alt="" className="col-4" />
                    <img src={b3} alt="" className="col-4" />
                </div>


            </section>
            <section className="home-bestdeals  mt-4">
                <h3>Best deals on Appialences</h3>
                <div className="home-row">

                    {/* 5 Products */}
                    {appiliance.map((item) => (
                        <div className="home-item" key={item.id} onClick={() => navigate(`/Products/${item.id}`)}
                            style={{ cursor: "pointer" }}>
                            <img src={item.image} alt={item.name} className="home-img" />
                            <p className="home-name">{item.name}</p>
                            <p className="home-price">
                                From <strong>₹{item.price}</strong>
                            </p>
                        </div>
                    ))}
                </div>
            </section>
            {/* Extra Info Section */}
            <section className="home-info">
                <h3>Flipkart: The One-stop Shopping Destination</h3>
                <p>
                    E-commerce is revolutionizing the way we all shop in India. Why do you want to hop from one store to another
                    in search of the latest phone when you can find it on the Internet in a single click? Not only mobiles,
                    Flipkart houses everything you can possibly imagine, from trending electronics like laptops, tablets, smartphones,
                    and mobile accessories to in-vogue fashion staples like shoes, clothing and lifestyle accessories; from modern
                    furniture like sofa sets, dining tables, and wardrobes to appliances that make your life easy like washing machines,
                    TVs, ACs, mixer grinder juicers and other time-saving kitchen and small appliances; from home furnishings like
                    cushion covers, mattresses and bedsheets to toys and musical instruments, we got them all covered. You name it,
                    and you can stay assured about finding them all here. For those of you with erratic working hours, Flipkart is your
                    best bet. Shop in your PJs, at night or in the wee hours of the morning. This e-commerce never shuts down.
                </p>

                <p>
                    What's more, with our year-round shopping festivals and events, our prices are irresistible. We're sure you'll
                    find yourself picking up more than what you had in mind. If you are wondering why you should shop from Flipkart
                    when there are multiple options available to you, well, the below will answer your question.
                </p>

                <h4>Flipkart Plus</h4>
                <p>
                    A world of limitless possibilities awaits you – Flipkart Plus was kickstarted as a loyalty reward programme
                    for all its regular customers at zero subscription fee. All you need is 500 supercoins to be a part of this service.
                    For every 100 rupees spent on Flipkart order, Plus members earn 4 supercoins & non-plus members earn 2 supercoins.
                    Early access during sales and shopping festivals, exchange offers and priority customer service are the top
                    benefits to a Flipkart Plus member. In short, earn more when you shop more!
                </p>

                <p>
                    What's more, you can even use the Flipkart supercoins for a number of exciting services, like:
                </p>

                <ul>
                    <li>An annual Zomato Gold membership</li>
                    <li>An annual Hotstar Premium membership</li>
                    <li>6 months Gaana plus subscription</li>
                    <li>Rupees 550 instant discount on flights on ixigo</li>
                </ul>

                <p>
                    Check out <a href="https://www.flipkart.com/plus/all-offers" target="_blank" rel="noopener noreferrer">
                        https://www.flipkart.com/plus/all-offers
                    </a> for the entire list. Terms and conditions apply.
                </p>
            </section>

        </>
    );
}

export default Home;
