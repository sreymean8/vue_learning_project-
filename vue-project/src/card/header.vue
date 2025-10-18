<template>
  <div class="new-collection-section">
    <div class="collection-grid"> 
      <div class="grid-card card-1">
        <div class="card-image-placeholder">
          <img src="data:image/jpeg;base64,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" alt="Одежда для женщин" />
        </div>
        <div class="card-overlay">
          <p class="card-title">Outfit iN 2025 for u</p>
          <button class="arrow-button">
            <span class="arrow-icon">→</span>
          </button>
        </div>
      </div>   
      <div class="grid-card card-2">
        <div class="card-image-placeholder">
          <img src="https://i.ytimg.com/vi/0F4uZyEUCgg/maxresdefault.jpg" alt="Одежда для девочек" />
        </div>
        <div class="card-overlay">
          <p class="card-title">happy in website </p>
          <button class="arrow-button">
            <span class="arrow-icon">→</span>
          </button>
        </div>
      </div>
      
      <div class="grid-card card-3">
        <div class="card-image-placeholder">
          <img src="https://i.ytimg.com/vi/dZRMFJZgBl8/sddefault.jpg" alt="Одежда для мальчиков" />
        </div>
        <div class="card-overlay">
          <p class="card-title">Good idea for cread new for website give you</p>
          <button class="arrow-button">
            <span class="arrow-icon">→</span>
          </button>
        </div>
      </div>
      
      <div class="grid-card card-4">
        <div class="card-image-placeholder">
          <img src="https://i.ytimg.com/vi/J_cYUkVrbNQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD54-w3oZYR9_MayySHQumdr8XHHg" alt="Аксессуары" />
        </div>
        <div class="card-overlay">
          <p class="card-title">Model</p>
          <button class="arrow-button">
            <span class="arrow-icon">→</span>
          </button>
        </div>
      </div>

    </div>
  </div>
</template>
<script setup lang="ts">
</script>
<style>
.new-collection-section {
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 20px;
  text-align: center;
}

.section-title {
  font-size: 2rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 40px;
  /* Assuming the color from the image is a deep red/brown */
  color: #a04040; 
}

.collection-grid {
  display: grid;
  /* 4 columns of equal fractional width */
  grid-template-columns: repeat(4, 1fr); 
  gap: 20px;
}

.grid-card {
  position: relative;
  background-color: #895b5b;
  /* Large rounded corners as shown in the image */
  border-radius: 20px; 
  overflow: hidden;
  height: 450px; /* Define a fixed height for visual balance */
}

/* Card Image Placeholder and Image Styling */
.card-image-placeholder {
  width: 100%;
  height: 100%;
}

.card-image-placeholder img {
  width: 100%;
  height: 100%;
  /* Ensure the image covers the entire card area without distortion */
  object-fit: cover; 
  display: block;
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 20px;
  /* Use flexbox to position the content (title on top, button on bottom right) */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none; /* Allows clicks to pass through to the image/link if desired */
}

.card-title {
  /* Styling for the background box behind the title text */
  background-color: rgba(255, 255, 255, 0.7); 
  color: #333;
  padding: 8px 15px;
  border-radius: 15px;
  font-size: 0.95rem;
  font-weight: 500;
  align-self: flex-start; /* Aligns the title box to the top left */
  pointer-events: auto; /* Re-enable pointer events for the title text area if it needs to be interactive */
}

/* Arrow Button */
.arrow-button {
  /* Position the button on the bottom right corner */
  align-self: flex-end; 
  background-color: rgba(255, 255, 255, 0.9);
  border: 1px solid #ccc;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  pointer-events: auto; /* Re-enable pointer events for the button */
  transition: background-color 0.2s;
}

.arrow-button:hover {
  background-color: #fff;
  border-color: #333;
}

.arrow-icon {
  font-size: 1.2rem;
  color: #333;
  font-weight: 700;
  line-height: 1;
}

@media (max-width: 992px) {
  .collection-grid {
    grid-template-columns: repeat(2, 1fr); 
  }
}
@media (max-width: 576px) {
  .collection-grid {
    grid-template-columns: 1fr; 
  }

  .grid-card {
    height: 350px;
  }
}
</style>