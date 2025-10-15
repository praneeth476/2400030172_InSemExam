import React, { useState, useEffect } from 'react';

// --- Responsive Product Card Component ---
// I've moved the component logic directly into this file to fix the error.
const ResponsiveProductCard = () => {
  // Sample product data
  const product = {
    name: 'Modern Wireless Keyboard',
    description: 'A sleek, low-profile keyboard with quiet keys, multi-device connectivity, and a rechargeable battery that lasts for weeks.',
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-462848995a81?w=800',
  };

  // State to track window width
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Effect to handle window resizing
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine layout based on width
  const isDesktopLayout = windowWidth > 768;

  // Dynamic Styles
  const styles = {
    card: {
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      flexDirection: isDesktopLayout ? 'row' : 'column',
      width: '100%', // Changed to take full width
      margin: '0', // Removed margin to stick to edges
      borderRadius: '0', // Removed border-radius for a seamless edge-to-edge look
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      backgroundColor: '#fff', 
    },
    imageContainer: {
      flexShrink: 0,
      width: isDesktopLayout ? '40%' : '100%', // Image takes up 40% of the card on desktop
      height: isDesktopLayout ? '450px' : '300px', // Larger image for better visuals
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    content: {
      padding: '25px 30px', // Increased padding for text content
      display: 'flex',
      flexDirection: 'column',
      textAlign: 'left',
    },
    title: {
      margin: '0 0 10px 0',
      fontSize: '1.75rem',
      color: '#333',
    },
    description: {
      color: '#666',
      lineHeight: '1.6',
      flexGrow: 1,
      marginBottom: '20px',
    },
    price: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#007bff',
      margin: '15px 0',
    },
    button: {
      padding: '15px 25px',
      fontSize: '1rem',
      color: '#fff',
      backgroundColor: '#007bff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      alignSelf: 'flex-start',
      transition: 'background-color 0.2s ease',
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
        <div style={styles.price}>${product.price.toFixed(2)}</div>
        <button style={styles.button}>Add to Cart</button>
      </div>
    </div>
  );
};


// --- Main App Component ---
function App() {
  // Styles for the main application container
  const appStyles = {
    minHeight: '100vh',
    backgroundColor: '#f4f6f8',
    // Padding is now handled by child elements to allow the card to be full-width
  };

  const headerContainerStyles = {
    padding: '20px',
    textAlign: 'center',
    fontFamily: 'Segoe UI, sans-serif',
  };

  const headerStyles = {
    color: '#2c3e50',
    marginBottom: '0.5rem',
  };

  const subheaderStyles = {
    color: '#7f8c8d',
    marginTop: '0',
    fontWeight: 'normal',
    marginBottom: '30px',
  };

  return (
    <div style={appStyles}>
      <div style={headerContainerStyles}>
        <h1 style={headerStyles}>React Responsive Component Demo</h1>
        <h2 style={subheaderStyles}>
          Resize your browser window to see the product card layout change.
        </h2>
      </div>

      {/* This is where your responsive component is rendered */}
      <ResponsiveProductCard />
    </div>
  );
}

export default App;

