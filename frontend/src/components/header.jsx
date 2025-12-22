import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate(); 

 const handleSearch  = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
 }
};

return (
  <form className="search-bar" onSubmit={handleSearch}>
            <img src="/images/searchicon.webp" alt="Search" className="search-icon" />

            <input type="text" placeholder="Search For Products, Brands and More" value={query} onChange={(e) => setQuery(e.target.value)} />
          </form>
);
  
}

function Header() {
    return (
      <header>
        <div className="container">
          <h1 className="logo">ShopEasy</h1>

          <SearchBar />

          <nav>
            <ul>
              <li><Link to="/" className="nav-item"> Home</Link></li>

              <li><Link to="/products"  className="nav-item"> Products</Link></li>

              <li><Link to="/cart" className="nav-item">
              <FaShoppingCart className="nav-icons" /> Cart</Link></li>

              <li>
                <div className="login-dropdown">
                  <Link to="login" className="header-login-btn" >
                
                  <img src="/images/loginlogo.svg" className="header-login-icon" alt="Login" />
                  <span className="h-login-text">Login</span>
                  <IoIosArrowDown className="arrow-icon" />
                  </Link>
                  
                  <div className="dropdown-content">
                    <div className="dropdown-header">
                    <span>New Customer?</span>
                    <Link to="/signup" className="signup-link"><span>Sign Up</span></Link>
                    </div>
                    <hr />
                    <Link to="/profile" className="dropdown-item">
                    <img src="/images/loginlogo.svg" className="dropdown-userlogo" />My Profile</Link>
                    <Link to="/orders" className="dropdown-item">
                    <img src="/images/orderlogo.svg" className="dropdown-userlogo" />Orders</Link>
                    <Link to="/wishlist" className="dropdown-item">
                    <img src="/images/heartlogo.svg" className="dropdown-userlogo" />Wishlist</Link>
                 </div>
                </div>
              </li>
            </ul>
           </nav>
        </div>
    </header>
  );
}

export default Header;