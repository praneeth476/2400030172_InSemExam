import React, { useState, useEffect } from 'react';

// You can import this component into your App.jsx like this:
// import ResponsiveProductCard from './components/ResponsiveProductCard';

const ResponsiveProductCard = () => {
  // Sample product data for the e-commerce card
  const product = {
    name: 'Modern Wireless Keyboard',
    description: 'A sleek, low-profile keyboard with quiet keys, multi-device connectivity, and a rechargeable battery that lasts for weeks.',
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-462848995a81?w=800', // A nice placeholder image
  };

  // 1. Use useState to store and track the window's width.
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // 2. Use useEffect to set up and clean up the resize event listener.
  useEffect(() => {
    // This function updates the state whenever the window is resized.
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Add the event listener when the component mounts.
    window.addEventListener('resize', handleResize);

    // This is a cleanup function. It removes the event listener when the
    // component unmounts to prevent memory leaks.
    return () => window.removeEventListener('resize', handleResize);
  }, []); // The empty array [] ensures this effect runs only once on mount.

  // 3. Determine the layout based on the current window width.
  const isDesktopLayout = windowWidth > 768;

  // --- Dynamic Styles ---
  // These styles will change based on the isDesktopLayout boolean.
  const styles = {
    card: {
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      // This is the core of the responsiveness:
      flexDirection: isDesktopLayout ? 'row' : 'column',
      maxWidth: isDesktopLayout ? '700px' : '350px',
      margin: '40px auto',
      border: '1px solid #ddd',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden', // Keeps the image within the rounded corners
      transition: 'max-width 0.3s ease-in-out',
    },
    imageContainer: {
      flexShrink: 0, // Prevents the image container from shrinking
      // The image takes up a fixed width on desktop, and full width on mobile.
      width: isDesktopLayout ? '250px' : '100%',
      height: '250px',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover', // Ensures the image covers the area without distortion
    },
    content: {
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
    },
    title: {
      margin: '0 0 10px 0',
      fontSize: '1.5rem',
      color: '#333',
    },
    description: {
      color: '#666',
      lineHeight: '1.5',
      flexGrow: 1, // Pushes the price and button to the bottom
    },
    price: {
      fontSize: '1.75rem',
      fontWeight: 'bold',
      color: '#007bff',
      margin: '15px 0',
    },
    button: {
      padding: '12px 20px',
      fontSize: '1rem',
      color: '#fff',
      backgroundColor: '#007bff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      alignSelf: 'flex-start', // Aligns button to the left
      transition: 'background-color 0.2s',
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.imageContainer}>
        <img src={product.imageUrl} alt={product.name} style={styles.image} />
      </div>
      <div style={styles.content}>
        <h2 style={styles.title}>{product.name}</h2>
        <p style={styles.description}>{product.description}</p>
        <div style={styles.price}>${product.price}</div>
        <button style={styles.button}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ResponsiveProductCard;