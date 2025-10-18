<script setup lang="ts">
 import { useMouseTracker } from "../components/useMouseTrancker.ts";
const { x, y } = useMouseTracker();
</script>

<template>
  <div class="card">
    <img
      src="https://i.pinimg.com/1200x/ee/df/fe/eedffe00682c7e9f820107808925e0a1.jpg"
      alt="Fashion outfit"
      class="card-img"
    />
    <h3>Everyday Fashion Outfits</h3>
    <p class="subtitle">Style that fits your mood ✨</p>

    <button class="shop-btn">🛍️ Shop Now</button>

    <p class="coords">x: {{ x }}, y: {{ y }}</p>
  </div>
</template>

<style>
.card {
  background: linear-gradient(135deg, #ffe0b2, #ffd180);
  color: #333;
  width: 280px;
  border-radius: 20px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  text-align: center;
  padding: 20px;
  transition: all 0.3s ease;
  margin: 50px auto;
  font-family: "Poppins", sans-serif;
}

.card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 15px 25px rgba(0, 0, 0, 0.25);
}

.card-img {
  width: 180px;
  height: 240px;
  border-radius: 15px;
  object-fit: cover;
  margin-bottom: 10px;
}

.subtitle {
  color: #555;
  font-size: 14px;
  margin-bottom: 10px;
}

.shop-btn {
  background-color: #539ee9;
  color: white;
  border: none;
  padding: 12px 25px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.shop-btn:hover {
  background-color: #50c3e0;
  transform: scale(1.08);
  box-shadow: 0 5px 15px rgba(80, 195, 224, 0.4);
}

.coords {
  font-size: 12px;
  margin-top: 10px;
  color: #666;
}
</style>
