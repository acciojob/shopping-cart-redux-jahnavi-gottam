import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, addToWishlist } from './redux/actions';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';

function App() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  return (
    <div className="App">
      <h1>Shopping Cart Application</h1>

      <div className="products">
        <h2>Products</h2>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <span>
                {product.name} - ${product.price}
              </span>
              <button onClick={() => dispatch(addToCart(product))}>
                Add to Cart
              </button>
              <button onClick={() => dispatch(addToWishlist(product))}>
                Add to Wishlist
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Cart />
      <Wishlist />
    </div>
  );
}

export default App;
