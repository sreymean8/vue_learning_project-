<script setup lang="ts">
 import { useMouseTracker } from "../components/useMouseTrancker.ts";
const { x, y } = useMouseTracker();
</script>

<template>
  <div id="category-grid">
    <div class="category-card women-card">
      <div class="content">
        <p class="item-count">2500+ Items</p>
        <h2>For Women's</h2>
        <p class="description">
          For fall and winter 2025, outfit <br>trends embrace a
          blend<br> of maximalism and minimalist influences<br>,
          featuring rich textures<br>
        </p>
        <ul class="item-list">
          <li>Blazers</li>
          <li>T-Shirts and Blouses</li>
          <li>Dresses</li>
          <li>Jackets & Coats</li>
          <li>Jeans</li>
          <li>Knit</li>
          <li>Sarees</li>
        </ul>
      </div>
      <div class="image-placeholder">
        <img
          src="https://i.pinimg.com/736x/15/65/71/156571ce5e324d57694a814185bd3e8a.jpg"
          alt="Two women modeling clothing"
        />
      </div>
    </div>

    <div class="category-card men-card">
      <div class="content">
        <p class="item-count">1500+ Items</p>
        <h2>For Men's</h2>
        <ul class="item-list">
          <li>Blazers</li>
          <li>T-Shirts and Shirts</li>
          <li>Jackets & Coats</li>
          <li>Jeans</li>
        </ul>
      </div>
      <div class="image-placeholder">
        <img
          src="https://i.pinimg.com/736x/ae/19/53/ae19538156a4e21239b6d431b65fab50.jpg"
          alt="Man in blazer and sunglasses"
        />
      </div>
    </div>

    <div class="category-card accessories-card">
      <div class="content">
        <p class="item-count">800+ Items</p>
        <h2>Accessories</h2>
        <ul class="item-list">
          <li>Handbags</li>
          <li>Watches</li>
          <li>Sunglasses</li>
          <li>Hat</li>
        </ul>
      </div>
      <div class="image-placeholder">
        <img
          src="https://i.pinimg.com/736x/ba/41/cb/ba41cb4c90f88850c48f5f616218b7bf.jpg"
          alt="Handbags and accessories"
        />
      </div>
    </div>
  </div>

  <!-- Floating cursor effect using x, y -->
  <div class="cursor-dot" :style="{ left: `${x}px`, top: `${y}px` }"></div>
</template>

<style>
#category-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 10px;
  max-width: 1300px;
  height: 700px;
  margin: 40px auto;
  padding: 0 10px;
}

.women-card {
  grid-column: 1 / 2;
  grid-row: 1 / 3;
}

.men-card {
  grid-column: 2 / 3;
  grid-row: 1 / 2;
}

.accessories-card {
  grid-column: 2 / 3;
  grid-row: 2 / 3;
}

.category-card {
  background: linear-gradient(135deg, #FFF5E1, #FFD6D6);
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  padding: 0;
  display: flex;
  transition: all 0.3s ease;
  cursor: pointer;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(40, 186, 86, 0.1);
}

.content {
  padding: 30px;
  flex: 1;
  z-index: 10;
}

.item-count {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
}

h2 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 15px;
}

.description {
  font-size: 14px;
  color: #444;
  margin-bottom: 20px;
}

.item-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.item-list li {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
}

.image-placeholder {
  position: relative;
  width: 100%;
  height: 100%;
}

.image-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.women-card {
  min-height: 600px;
}
.women-card .image-placeholder {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 60%;
  height: 100%;
  z-index: 5;
}
.men-card {
  display: flex;
  flex-direction: column;
  min-height: 350px;
}
.men-card .image-placeholder {
  width: 100%;
  height: 200px;
}
/* Accessories Card */
.accessories-card {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  min-height: 300px;
}
.accessories-card .content {
  flex-basis: 40%;
  padding-bottom: 50px;
}
.accessories-card .image-placeholder {
  width: 60%;
  align-self: stretch;
}

@media (max-width: 768px) {
  #category-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }

  .women-card,
  .men-card,
  .accessories-card {
    grid-column: 1 / 2;
    grid-row: auto;
  }

  .women-card {
    min-height: 400px;
  }

  .category-card {
    flex-direction: column;
  }

  .accessories-card .content {
    padding-bottom: 20px;
  }
}

.cursor-dot {
  position: fixed;
  width: 10px;
  height: 10px;
  background: #ff4081;
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: transform 0.05s linear;
  z-index: 9999;
}
/* Hide the custom cursor on touch devices */
@media (pointer: coarse) {
  .cursor-dot {
    display: none;
  }
}
</style>