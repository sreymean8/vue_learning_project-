<template>
  <div class="footer-wrapper">
    <div class="newsletter-section">
      <div class="newsletter-content">
        <div class="text-block">
          <h2 class="title">Subscribe our newsletter</h2>
          <p class="description">
            Subscribe to our newsletter and be the first to receive insights, 
            updates, and expert tips on optimizing your financial management.
          </p>
        </div>

        <div class="form-block">
          <label for="email-subscribe" class="stay-updated-text">Stay up to date</label>
          <div class="input-group">
            <input 
              type="email" 
              id="email-subscribe" 
              placeholder="Enter your email" 
              class="email-input"
              aria-label="Enter your email address"
            >
            <button class="subscribe-btn" type="submit">Subscribe</button>
          </div>
          <p class="privacy-text">
            By subscribing you agree to our <a href="#" class="privacy-link">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>

    <footer class="main-footer">
      <div class="footer-columns">    
        <div class="column logo-column">
          <div class="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" :fill="primaryColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.5 12L15.429 5V9.43L9.571 3V7.43L2.5 0V12L9.571 4.57V8.57L15.429 14.57V10.57L22.5 18V12ZM15.429 17.57L22.5 24V18L15.429 11V15.57L9.571 9.57V13.57L2.5 7.57V14.57L9.571 21.57V17.57L15.429 23.57V19.57L22.5 27V21.57L15.429 14.57V18.57L9.571 24.57V20.57L2.5 14.57" fill="#0D5F4A"/>
            </svg>
            <span class="logo-text">payable</span>
          </div>
          <p class="tagline">Make your complicated finance more simple</p>
        </div>

        <div class="column">
          <h4 class="column-title">Features</h4>
          <ul class="link-list">
            <li><a href="#">Payment</a></li>
            <li><a href="#">Card</a></li>
            <li><a href="#">Pricing</a></li>
          </ul>
        </div>

        <div class="column">
          <h4 class="column-title">Support</h4>
          <ul class="link-list">
            <li><a href="#">Help</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div class="column">
          <h4 class="column-title">Legal</h4>
          <ul class="link-list">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Services</a></li>
            <li><a href="#">Cookies</a></li>
          </ul>
        </div>   
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'AppFooter',
  // Expose the primary color to the template for use in the SVG fill
  computed: {
    primaryColor() {
      // Must match the CSS variable defined below
      return '#0D5F4A'; 
    }
  }
};
</script>

<style scoped>

.footer-wrapper {
  /* Define variables locally within the wrapper class */
  --primary-color: #0D5F4A; /* Dark Teal/Green */
  --secondary-color: #79C36B; /* Light/Lime Green (Button) */
  --text-color-light: #ffffff;
  --text-color-dark: #333333;
  --input-bg: rgba(rgb(114, 182, 165)5, 255, 0.15); /* Slightly transparent white for better visibility on dark bg */

  width: 100%;
  background-color: #dba6a6;
  font-family: Arial, sans-serif;
  padding-top: 50px;
}

.newsletter-content {
  display: flex;
  background: linear-gradient(135deg, #FFF5E1, #FFD6D6); /* 🌈 New gradient background */
  padding: 40px 60px;
  border-radius: 8px;
  color: var(--text-color-dark); /* Change text color for better contrast */
  gap: 60px;
  
}


.newsletter-content {
  display: flex;
  background: linear-gradient(135deg, #c6c0b8, #FFD6D6); /* 🌈 New gradient background */
  padding: 40px 60px;
  border-radius: 8px;
  color: var(--text-color-dark); /* Change text color for better contrast */
  gap: 60px;
}

.text-block {
  flex: 1;
  max-width: 50%;
  color: rgb(218, 97, 97);
}

.title {
  font-size: 2.2rem;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: 15px;
  line-height: 1.2;
}

.description {
  font-size: 1rem;
  font-weight: 300;
  opacity: 0.8;
  margin: 0;
}

/* Right Side: Form Block */
.form-block {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  max-width: 50%;
}

/* Changed from p to label for accessibility */
.stay-updated-text {
  font-size: 0.85rem;
  font-weight: 600;
  opacity: 0.9;
  margin-bottom: 8px;
}

.input-group {
  display: flex;
  width: 100%;
  margin-bottom: 8px;
}

.email-input {
  flex-grow: 1;
  padding: 12px 15px;
  border: none;
  background-color: rgb(223, 149, 149);
  color: var(--text-color-light);
  font-size: 1rem;
  /* Use transparent background for placeholder to match the image better */
  border-radius: 4px 0 0 4px;
}

.email-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.subscribe-btn {
  padding: 12px 20px;
  border: none;
  background-color:rgb(206, 88, 88); 
  color: var(--primary-color); /* Dark text on light button */
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  border-radius: 0 4px 4px 0;
  transition: background-color 0.2s;
}
.subscribe-btn:hover {
  background-color: #ea8784;
}
.privacy-text {
  font-size: 0.75rem;
  opacity: 0.7;
  margin: 0;
}

.privacy-link {
  color:rgb(17, 14, 9);
  text-decoration: underline;
  opacity: 0.9;
}

.main-footer {
  padding: 40px 20px;
  max-width: 1000px;
  margin: 0 auto;
}

.footer-columns {
  display: flex;
  justify-content: space-between;
  gap: 30px;
}

.column {
  flex-grow: 1;
  max-width: 250px;
}

.logo-column {
  flex-grow: 2;
  max-width: 350px;
}

.logo {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.logo svg {
  width: 28px;
  height: 28px;
  margin-right: 5px;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
}

.tagline {
  font-size: 0.9rem;
  color: #110808;
  line-height: 1.4;
}

.column-title {
  font-size: 1rem;
  font-weight: 600;
  color: rgb(216, 57, 57);
  margin-bottom: 15px;
}
.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.link-list li {
  margin-bottom: 8px;
}
.link-list a {
  text-decoration: none;
  color: #0f0c08;
  font-size: 0.9rem;
  transition: color 0.2s;
}
.link-list a:hover {
  color:rebeccapurple;
}
@media (max-width: 900px) {
  .newsletter-content {
    flex-direction: column;
    padding: 40px;
    gap: 30px;
  }
  .text-block, .form-block {
    max-width: 100%;
  }
  .input-group {
    max-width: 400px; 
  }
}
@media (max-width: 600px) {
  .footer-columns {
    flex-wrap: wrap;
    gap: 30px;
  }
  .column {
    flex-basis: 40%;
    min-width: 150px;
  }
  .logo-column {
    flex-basis: 100%;
    margin-bottom: 20px;
  }
}
</style>