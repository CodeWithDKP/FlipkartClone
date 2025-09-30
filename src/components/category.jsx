import Minutes from '../assets/category/Minutes.webp';
import TVs from '../assets/category/TV&Appliances.webp';
import Electronics from '../assets/category/Electronics.webp';
import Fashion from '../assets/category/Fashion.webp';
import Home from '../assets/category/Home&Kithcen.webp';
import Beauty from '../assets/category/Beauty&toys.webp';
import Furniture from '../assets/category/Forniture.webp';
import Flight from '../assets/category/Flight Bookings.webp';
import Grocery from '../assets/category/Grocry.webp';
import Mobiles from '../assets/category/mobiles & electronics.webp';
import '../styles/catogery.css';
import { useNavigate } from "react-router-dom";

function Category() {
      const navigate = useNavigate();
    const categories = [
        { name: "Minutes", image: Minutes },
        { name: "Mobiles & Tablets", image: Mobiles },
        { name: "TVs & Appliances", image: TVs },
        { name: "Electronics", image: Electronics },
        { name: "Fashion", image: Fashion },
        { name: "Home & Kitchen", image: Home },
        { name: "Beauty & toys", image: Beauty },
        { name: "Furniture", image: Furniture },
        { name: "Flight Bookings", image: Flight },
        { name: "Grocery", image: Grocery }
       
    ];
    

    return (
        <section className='catogery-section'>
            <div className="continer">
                <div className='row'>
                    {categories.map((category, index) => (
                        <div key={index} className="category-item col " onClick={() => navigate(`/products/${category.name.toLowerCase().replace(/ &/g, '').replace(/\s+/g, '-')}`)} 
  style={{ cursor: "pointer" }}>
                            <img src={category.image} alt={category.name} className="category-image" />
                            <p className="category-name">{category.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Category;