<template>
  <div class="slider-wrapper">
    <div class="slider-container" 
         @mouseenter="stopAutoSlide" 
         @mouseleave="startAutoSlide">

      <div 
        v-for="(slide, index) in slides" 
        :key="index"
        :class="['elegant-hero-slide', { 'active': currentSlide === index }]"
        :style="{ 
          backgroundImage: `url(${slide.imageUrl})`,
          backgroundColor: slide.bgColor 
        }"
      >
        <div class="slide-overlay"></div>

        <div class="slide-content">
          <div class="text-block">
            <p class="sub-text">{{ slide.subText }}</p>
            <h1 class="headline" v-html="slide.headline"></h1>
            <div class="cta-buttons">
              <button class="btn btn-primary">{{ slide.primaryCta }}</button>
              <button class="btn btn-secondary">{{ slide.secondaryCta }}</button>
            </div>
          </div>
        </div>
        
      </div>
      
      <button class="nav-arrow left-arrow" @click="prevSlide" aria-label="Previous Slide">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"/></svg>
      </button>

      <button class="nav-arrow right-arrow" @click="nextSlide" aria-label="Next Slide">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 123.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"/></svg>
      </button>

      <div class="slider-dots">
        <span 
          v-for="(slide, index) in slides" 
          :key="'dot-' + index"
          :class="['dot', { 'active': currentSlide === index }]"
          @click="currentSlide = index"
          :aria-label="'Go to slide ' + (index + 1)"
          role="button"
        ></span>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: 'ElegantSlider',
  data() {
    return {
      currentSlide: 0,
      slideInterval: null, // To hold the interval ID for auto-play
      slides: [
        // Slide 1: Shoes/Fashion
        {
          headline: 'Elevate Your <br><span class="style-word">Style!</span>',
          subText: 'THEIR FAVORITES',
          primaryCta: 'Shop now',
          secondaryCta: 'More Highlights',
          imageUrl: 'https://scontent.fpnh9-2.fna.fbcdn.net/v/t39.30808-6/511853975_122130674354817076_6639496859490981871_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=104&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=rXVsQBbLWZUQ7kNvwGnPF30&_nc_oc=AdlguPAf_Hn-mT4E-fUz8_F2gUGTFdT_PCPxm77fteAiLOu1Jt9XN7SHz2OTMHlUTs0&_nc_zt=23&_nc_ht=scontent.fpnh9-2.fna&_nc_gid=ayJrBB8lXKVuEuAh4wIKjw&oh=00_AfdAWDL-lwhI25-WUO4tq9xRZNYTmh2Kwq_4kmEEJmMkCw&oe=68F84C4B', 
          bgColor: '#f4e8e5',
        },
        // Slide 2: Tech/Modern
        {
          headline: 'Next-Gen <br><span class="style-word">Innovation</span>',
          subText: 'SPRING COLLECTION 2024',
          primaryCta: 'View Collection',
          secondaryCta: 'Get 10% Off',
          imageUrl: 'https://cdn.shopify.com/s/files/1/1475/9548/files/BF_personality_psd_480x480.jpg?v=1640521365',

          bgColor: '#f0f0f0',
        },
        // Slide 3: Jewelry/Luxury
        {
          headline: 'Luxury In <br><span class="style-word">Every Detail</span>',
          subText: 'EXCLUSIVE ACCESSORIES',
          primaryCta: 'Explore Jewelry',
          secondaryCta: 'Book Consultation',
          imageUrl: 'https://cdn.prod.website-files.com/67b7344dc6f259cb92c91eae/682366eb5e88b9944d44d52f_67e152a53a0f38689d4bf278_Softboy-Header.webp', 
          bgColor: '#e3e4df',
        },
      ],
    };
  },
  methods: {
    nextSlide() {
      // Loop back to the first slide
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    },
    prevSlide() {
      // Loop back to the last slide
      this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    },
    startAutoSlide() {
      // Start auto-slide only if it's not already running
      if (!this.slideInterval) {
        this.slideInterval = setInterval(this.nextSlide, 5000); // Change slide every 5 seconds
      }
    },
    stopAutoSlide() {
      // Stop auto-slide on hover/focus
      clearInterval(this.slideInterval);
      this.slideInterval = null;
    }
  },
  mounted() {
    this.startAutoSlide(); // Start auto-play when the component mounts
  },
  beforeUnmount() {
    this.stopAutoSlide(); // Clean up the interval before the component is destroyed
  }
};
</script>

<style scoped>

.slider-wrapper {
  width: 100%;
  /* Optional: Set a max-width for desktop containment */
  /* max-width: 1400px; */ 
  margin: 0 auto;
}

.slider-container {
  position: relative;
  width: 100%;
  height: 90vh; /* Full vertical viewport height */
  max-height: 800px;
  overflow: hidden;
  font-family: 'Poppins', sans-serif; /* A more elegant font */
}

.elegant-hero-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  /* Use CSS opacity for a smooth cross-fade effect */
  opacity: 0;
  transition: opacity 1s ease-in-out;
  display: flex;
  align-items: center; 
  justify-content: flex-start; 
}

.elegant-hero-slide.active {
  opacity: 1;
  z-index: 2; /* Keep active slide on top */
}

.slide-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* Dark overlay focused on the text side */
    background: linear-gradient(to right, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.4) 30%, rgba(0, 0, 0, 0) 100%);
    z-index: 3;
}

.slide-content {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  z-index: 4; /* Above the overlay */
}

.text-block {
  max-width: 650px;
  color: #fff; 
  /* Subtle shadow for text pop, but mostly relying on the overlay */
  /* text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5); */ 
}

.sub-text {
  font-size: 1.1rem;
  letter-spacing: 4px;
  font-weight: 300;
  margin-bottom: 15px;
  text-transform: uppercase;
  opacity: 0.8;
}

.headline {
  font-size: 5rem;
  font-weight: 900;
  line-height: 1.1;
  margin: 0 0 30px 0;
}

.style-word {
  color: #ffc107;
  font-style: italic;

}


.cta-buttons {
  margin-top: 40px;
  display: flex;
  gap: 20px;
}

.btn {
  padding: 15px 35px;
  border: 2px solid transparent;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  transition: all 0.3s ease;
  border-radius: 50px; 
}

.btn-primary {
  background-color: #ffc107;
  color: #1a1a1a;
  border-color: #ffc107;
}

.btn-primary:hover {
  background-color: #e0a800;
  border-color: #e0a800;
}

.btn-secondary {
  background-color: transparent;
  color: #fff;
  border-color: #fff;
}

.btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: #ffc107;
  color: #ffc107;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: #fff;
  cursor: pointer;
  z-index: 10; 
  transition: all 0.3s ease;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.8;
}

.nav-arrow:hover {
  background: rgba(255, 255, 255, 0.3);
  opacity: 1;
  transform: translateY(-50%) scale(1.05);
}

.nav-arrow svg {
  fill: currentColor;
  width: 18px;
  height: 18px;
}

.left-arrow {
  left: 40px;
}

.right-arrow {
  right: 40px;
}

/*
|--------------------------------------------------------------------------
| 6. PAGINATION DOTS
|--------------------------------------------------------------------------
*/
.slider-dots {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  gap: 12px;
}

.dot {
  display: block;
  width: 10px;
  height: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.dot:hover {
  background-color: rgba(255, 255, 255, 0.8);
}

.dot.active {
  background-color: #ffc107; /* Gold accent for active dot */
  width: 30px;
  height: 10px;
  border-radius: 5px;
  border-color: #fff;
}

/*
|--------------------------------------------------------------------------
| 7. RESPONSIVENESS
|--------------------------------------------------------------------------
*/
@media (max-width: 992px) {
  .headline {
    font-size: 3.5rem;
  }
  .slide-content {
    padding: 0 5%;
  }
  .nav-arrow {
    width: 45px;
    height: 45px;
  }
  .left-arrow {
    left: 20px;
  }
  .right-arrow {
    right: 20px;
  }
}

@media (max-width: 768px) {
  .headline {
    font-size: 2.5rem;
    text-align: center;
  }
  .sub-text {
    font-size: 0.9rem;
    text-align: center;
  }
  .text-block {
    max-width: 90%;
    margin: 0 auto;
  }
  /* Center the content block completely on smaller screens */
  .slide-content {
    justify-content: center;
  }
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  .btn {
    width: 250px;
    max-width: 80%;
  }
  /* Make overlay darker to ensure text readability on all phones */
  .slide-overlay {
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.7) 100%);
  }
  /* Hide arrows on very small screens to maximize space */
  .nav-arrow {
    display: none;
  }
}
</style>