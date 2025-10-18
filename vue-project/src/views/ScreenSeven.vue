<script setup lang="ts">
import { ref, computed } from 'vue';
// Assuming useMouseTracker provides reactive 'x' and 'y' properties
import { useMouseTracker } from "../components/useMouseTrancker.ts";

const { x, y } = useMouseTracker();
const imageSide = ref<HTMLElement | null>(null);

// =======================================================
// COMPUTED PROPERTY FOR PARALLAX EFFECT
// =======================================================

// Calculate the transform style based on mouse position
const imageTransformStyle = computed(() => {
    // If the element ref hasn't been set yet, return an empty string
    if (!imageSide.value) return '';

    // Get the center of the image container to calculate movement relative to it
    const rect = imageSide.value.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate normalized deviation from the center
    // We limit the movement range to avoid excessive tilting
    const moveX = (x.value - centerX) / 50; // Divided by 50 to control sensitivity
    const moveY = (y.value - centerY) / 50;

    // Apply a slight 3D rotation and translation
    return `
        transform: rotateX(${-moveY}deg) rotateY(${moveX}deg) 
                   translateX(${moveX / 2}px) translateY(${moveY / 2}px);
        transition: transform 0.1s linear; /* Use linear for a more immediate feel */
    `;
});
</script>

<template>
    <div class="spring-sale-banner">
        <div class="content-side">
            <h3 class="main-heading">
                ✨Spring Beauty Sale
                <span class="discount">Up to 40% OFF
                </span>
            </h3>
            
            <p class="tagline">
                Fresh formulas. Soft hues. Skin that glows like spring mornings
                <img src="">
                  

            </p>
            
            <button class="shop-button"style="cursor: pointer">
                Shop Now
            </button>
            
            <p class="sub-text">
                Limited edition picks inspired by the season of renewal.
            </p>
        </div>
        
        <div class="image-side" ref="imageSide">
            <img 
                src="https://i.ytimg.com/vi/MO60D_UgGFQ/maxresdefault.jpg" 
                alt="Pink Grapefruit Product and Slices" 
                :style="imageTransformStyle"
            />
        </div>
    </div>
</template>

<style scoped>
/* ======================================================
  YOUR ORIGINAL CSS (with minor adjustments for the effect)
  ======================================================
*/


* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}


.spring-sale-banner {
background: linear-gradient(135deg, #FFF5E1, #FFD6D6);

    display: flex;
    align-items: center;
    max-width: 1400px;
    margin: 40px auto;
    min-height: 450px;
    color: var(--text-color);
    /* For the 3D effect: establish a perspective on the container */
    perspective: 1000px; 
}

/* Left Content Side */
.content-side {
    flex: 1;
    padding: 40px 60px;
    max-width: 50%;
}

.main-heading {
    font-family: var(--heading-font);
    font-size: 3.5rem;
    line-height: 1.1;
    margin-bottom: 20px;
    font-weight: 500;
    display: flex;
    flex-direction: column;
}

.discount {
    font-size: 2.5rem;
    font-weight: 700;
}

.tagline {
    font-size: 1.1rem;
    margin-bottom: 30px;
    line-height: 1.5;
}

.shop-button {
      background: linear-gradient(135deg, #cf9031, #ffd180);

    color: var(--button-text);
    font-size: 1rem;
    padding: 12px 30px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 15px;
    transition: background-color 0.3s;
}

.shop-button:hover {
      background: linear-gradient(135deg, #ba84b5, #ffd180);
;
}

.sub-text {
    font-size: 0.85rem;
    color: var(--text-color);
    opacity: 0.8;
}

/* Right Image Side */
.image-side {
    flex: 1;
    padding: 20px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    /* Ensure the image container is static for relative positioning */
}

.image-side img {
    max-width: 100%;
    height: auto;
    display: block;
    width: 90%; 
    object-fit: contain;
    /* Set a smooth transition on all properties for when the mouse leaves */
    transition: transform 0.5s ease-out; 
    /* The computed style overrides this with a linear transition while mouse is moving */
}

/* Responsiveness for Smaller Screens */
@media (max-width: 992px) {
    .spring-sale-banner {
        flex-direction: column;
        perspective: none; /* Disable 3D effect on small screens */
    }

    .content-side {
        max-width: 100%;
        padding: 40px 20px;
        text-align: center;
    }

    .main-heading {
        font-size: 2.5rem;
    }

    .discount {
        font-size: 1.8rem;
    }

    .image-side {
        min-height: 300px;
        width: 100%;
    }
}
</style>