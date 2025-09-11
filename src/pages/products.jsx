import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Heart } from "lucide-react";
import "./Products.css";
import { Link, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UpdatefavContext } from "../components/whishlistcounter";
import { useContext } from "react";


function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("");
  const {updateFav}=useContext(UpdatefavContext);
  const location=useLocation();
  useEffect(()=>{
    if(location.state?.category){
      setSelectedCategory(location.state.category.toLowerCase())
    }
  },[location.state]);

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const fav = (p) => {
    let itemexist = user.fav.find((f) => f.id === p.id);
    if (itemexist) {
      return toast.error("😍 item already on there!", { autoClose: 800 });
    }
  
    let fave = {
      ...user,
      fav: [...user.fav, { ...p, quantity: 1 }],
    };


    axios.put(`http://localhost:3001/users/${user.id}`, fave).then(() => {
      localStorage.setItem("user", JSON.stringify(fave));
      setUser(fave);
      updateFav();
      toast.success("🤩 Item added successfully!", { autoClose: 2000 });
    })
    .catch(()=>{
      console.error(err);
    })
  };

  
  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, []);

 
  const categories = useMemo(() => {
    const allCats = products.map((p) => p.category?.toLowerCase());
    return ["all", ...new Set(allCats)];
  }, [products]);

 
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesSearch = p.name?.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || p.category?.toLowerCase() === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "lowToHigh") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, selectedCategory, sortOrder]);

  return (
    <div>
    <div className="products-container">
      <h4>Welcome! We’re so glad you’re here—happy shopping! 🛒</h4>

     
      <div className="filter-container">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map((category, idx) => (
            <option key={idx} value={category}>
              {category.toUpperCase()}
            </option>
          ))}
        </select>

        <input
          id="search"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="filter-input"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="filter-select"
        >
          <option value="">Sort by</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>
    
      <div className="product-grid">
        {filteredProducts.map((product) => (
           product.status=='active'&&
          <div key={product.id} className="product-card">
            <div className="wishlist-icon">
              <Heart
                size={24}
                stroke={user?.fav?.some((f)=>f.id===product.id)?"red":"gray"}
                fill={user?.fav?.some((f) => f.id === product.id) ? "red" : "gray"}
                style={{ cursor: "pointer" }}
                onClick={() => fav(product)}
              />
            </div>

            <h3 className="product-title">{product.name}</h3>
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <p className="product-price">Price: ₹{product.price}</p>
            <div className="product-buttons">
              <button className="cart-btn">
                <Link
                  to={`/products/${product.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  View Details
                </Link>
              </button>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer />
    </div>
    </div>
  );
}

export default Products;