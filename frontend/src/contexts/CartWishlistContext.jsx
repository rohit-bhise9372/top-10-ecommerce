
import { createContext, useContext, useEffect, useState } from "react";

const CartWishlistContext = createContext();

export const MAX_PRODUCT_QUANTITY = 10;

export function CartWishlistProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlistItems");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Add product to cart
  function addToCart(product, quantity = 1) {
    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    );

    const currentQuantity = existingProduct
      ? existingProduct.quantity
      : 0;

    if (currentQuantity + quantity > MAX_PRODUCT_QUANTITY) {
      return false;
    }

    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }

    return true;
  }

  // Remove product from cart
  function removeFromCart(productId) {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  }

  // Clear cart
  function clearCart() {
    setCartItems([]);
  }

  // Increase quantity
  function increaseQuantity(productId) {
    const existingProduct = cartItems.find(
      (item) => item.id === productId
    );

    if (
      !existingProduct ||
      existingProduct.quantity >= MAX_PRODUCT_QUANTITY
    ) {
      return false;
    }

    setCartItems(
      cartItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

    return true;
  }

// Decrease quantity
function decreaseQuantity(productId) {
  const existingProduct = cartItems.find(
    (item) => item.id === productId
  );

  if (!existingProduct || existingProduct.quantity <= 1) {
    return false;
  }

  setCartItems(
    cartItems.map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
  );

  return true;
}

  // Add to wishlist
  function addToWishlist(product) {
    const alreadyExists = wishlistItems.some(
      (item) => item.id === product.id
    );

    if (!alreadyExists) {
      setWishlistItems([...wishlistItems, product]);
    }
  }

  // Remove from wishlist
  function removeFromWishlist(productId) {
    setWishlistItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  }

  // Move wishlist product to cart
  function moveToCart(product) {
    const added = addToCart(product);

    if (added) {
      removeFromWishlist(product.id);
    }

    return added;
  }

  // Move cart product to wishlist
  function moveToWishlist(product) {
    addToWishlist(product);
    removeFromCart(product.id);
  }

  return (
    <CartWishlistContext.Provider
      value={{
        cartItems,
        wishlistItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        addToWishlist,
        removeFromWishlist,
        moveToCart,
        moveToWishlist,
        clearCart,
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
}

export function useCartWishlist() {
  return useContext(CartWishlistContext);
}
