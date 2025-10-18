<template>
  <header>
    <div class="top-bar">
      <div class="top-bar-content">
        <div class="contact-info">
          <b href="mailto:info@company.com" class="contact-link">
            <i class="fas fa-envelope"></i> info@company.com
          </b>
          <b href="tel:61040384240" class="contact-link phone-number">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" height="10" width="10" fill="currentColor">
            <path d="M493.4 24.6l-104-24c-11.1-2.6-22.7 1.5-29.8 10.4l-48 60c-7.4 9.3-8.6 22.2-3 32.8l48 96c4.7 9.5 14 16 24.6 17.4l60 8c-35.6 82.9-106.4 153.7-189.3 189.3l-8-60c-1.4-10.6-7.9-19.9-17.4-24.6l-96-48c-10.6-5.6-23.5-4.4-32.8 3l-60 48c-8.9 7.1-13 18.7-10.4 29.8l24 104c2.4 10.5 10.2 19.1 20.6 22.6 52.8 17.7 109.8 27.4 168.4 27.4 176.7 0 320-143.3 320-320 0-58.6-9.7-115.6-27.4-168.4-3.5-10.4-12.1-18.2-22.6-20.6z"/>
          </svg>(610) 403-8240
          </b>
        </div>
        <div class="utility-icons">
                  <!-- ❤️ Heart Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="20" width="20" fill="currentColor">
            <path d="M305 151.1L320 171.8L335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1L576 231.7C576 343.9 436.1 474.2 363.1 529.9C350.7 539.3 335.5 544 320 544C304.5 544 289.2 539.4 276.9 529.9C203.9 474.2 64 343.9 64 231.7L64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1z"/>
          </svg>

          <!-- 📱 Mobile Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" height="20" width="20" fill="currentColor">
            <path d="M0 64C0 28.7 28.7 0 64 0H320c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 
            0-64-28.7-64-64V64zm240 416a16 16 0 1 0 0-32 16 16 0 1 0 0 32zM64 64V416H320V64H64z"/>
          </svg>

          <!-- 🌐 Globe + Down Arrow (Combined) -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="20" width="20" fill="currentColor">
            <!-- Globe -->
            <path d="M320 32C150 32 16 166 16 336S150 640 320 640 624 506 624 336 490 32 320 32zm0 64a240 240 0 1 1 0 480 240 240 0 0 1 0-480z"/>
            <!-- Down Arrow -->
            <path d="M320 400L400 320H240z"/>
          </svg>
        </div>
      </div>
    </div>
    <nav class="main-nav">
      <div class="main-nav-content">
        <div class="logo">
          It's <span class="logo-code">Code</span>
        </div>   
        <ul class="nav-links">
          <li><a to ="./card/navigetion.vue">Home</a></li>
          <li><a to ="#" class="nav-link">About</a></li>
          <li><a to ="#" class="nav-link">Shop</a></li>
          <li><a to ="#" class="nav-link">Contact</a></li>
        </ul>
        
        <div class="action-icons">
          
          <div class="svg-icon-wrapper action-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"height="22" width="22">
            <path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"/>
          </svg>
          </div> 
          <div class="cart-icon action-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"height="22" width="22">
              <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"/></svg>
            <span class="badge">100</span>
          </div>
          
          <div class="user-icon action-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"height="22" width="22">
              <path d="M305 151.1L320 171.8L335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1L576 231.7C576 343.9 436.1 474.2 363.1 529.9C350.7 539.3 335.5 544 320 544C304.5 544 289.2 539.4 276.9 529.9C203.9 474.2 64 343.9 64 231.7L64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1z"/></svg>
            <span class="badge badge-red">99</span>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>
<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>
<style>
.top-bar {
  background-color: #ae6c6c;
  color: #fff;
  font-size: 0.85rem;
  padding: 8px 0;
}
.top-bar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.contact-info {
  display: flex;
  gap: 20px;
}

.contact-link {
  color: #fff;
  text-decoration: none;
  transition: color 0.2s;
}

.contact-link:hover {
  color: #ccc;
}

.utility-icons i {
  margin-left: 10px;
  opacity: 0.8;
  cursor: pointer;
}
.main-nav {
  background-color: #dfc495;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}
.main-nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
}
.logo {
  font-size: 28px;
  font-weight: 700;
  color: #c15c18;
}
.logo-code {
  color: #d48318;
}
.nav-links {
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
  flex-grow: 1; 
  justify-content: center; 
}
.nav-links li {
  margin: 0 15px;
}
.nav-link {
  text-decoration: none;
  color: #945d0a;
  font-size: 16px;
  font-weight: 500;
  padding: 5px 0;
  transition: color 0.2s;
}
.nav-link:hover {
  color: #c88511;
}
.icons{
  gap:10px

}
.action-icons {
  display: flex;
  align-items: center;
  gap: 15px;
}
.action-icon {
  font-size: 22px; /* Used for scaling Font Awesome icons */
  cursor: pointer;
  position: relative; 
  color: #333;
  /* Add padding/margin for consistent spacing with SVG */
  display: flex; 
  align-items: center;
}
.action-icon:hover {
    color: #d28315;
}

/* Styling for the custom SVG */
.custom-svg-icon {
  
    width: 32px; 
    height: 32px;
    fill: currentColor; 
}

/* Badges (No Change) */
.badge {
  position: absolute;
  top: -8px;
  right: -12px;
  background-color: #000;
  color: rgb(239, 227, 227);
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: bold;
  line-height: 1;
}
.badge-red {
  background-color: #d79911;
}
</style>