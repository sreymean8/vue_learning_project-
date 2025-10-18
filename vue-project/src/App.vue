<script setup lang="ts">
import ScreenOne from './views/ScreenOne.vue';
import ScreenTwo from './views/ScreenTwo.vue';
import ScreenThere from './views/Screenthere.vue';
import Screenfour from './views/Screenfour.vue';
import Screenfive from './views/Screenfive.vue';
import ScreenOne1 from './views/ScreenOne1.vue';
import ScreenTwo2 from './views/ScreenTwo2.vue';
import ScreenThere3 from './views/Screenthere3.vue';
import Screenfour4 from './views/Screenfour4.vue';
import Screenfive5 from './views/Screenfive5.vue';
import ScreenSix from './views/ScreenSix.vue';
import ScreenSeven from './views/ScreenSeven.vue';
import Navigetion from './card/navigetion.vue';
import header2 from './card/header.vue';
import cardheader from './card/cardheader.vue';
import cheadersilde from './Silde/headersilde.vue';
import endvue from './flooter/end.vue';
</script>

<template>
  
 
  <div class="Navbar">
    <Navigetion class="navbar"/>
  </div>
  <br>
  <div class="silde">
     <cheadersilde class="slide"/>
  </div>
  <div class="header">
    <header2 class="header"/>
  </div>
   <br>
   
  <div class="header_card_big">
    <cardheader class="cardheader"/>
  </div>
  <br>
  <div class="container">
    <ScreenOne class="screen" />
    <ScreenTwo class="screen" />
    <ScreenThere class="screen" />
    <Screenfour class="screen" />
    <Screenfive class="screen" />
  </div>
  <br><br>
    <div class="card-container">
    <ScreenOne1 class=".card " />
    <ScreenTwo2 class=".card " />
    <ScreenThere3 class=".card " />
    <Screenfour4 class=".card " />
    <Screenfive5 class=".card " />
  </div>
<h5>Outfit 2025</h5>
  <div class="container_big">
      <ScreenSix class="screen" />
      <ScreenSeven class="screen" />
  </div>
  <div class="footer">
    <endvue class="endvue"/>
  </div>
</template>
<style>

.container {
  display: flex;
  justify-content: center;
  gap: 20px;
}
.screen {
  border: 1px solid black;
  height: 350px;
  justify-content: center;
  padding: 10px;
}

.card-container {
  display: flex;
  justify-content: center;
  gap: 20px;
}
.card {
  border: 1px solid black;
  height: 350px;
  justify-content: center;
  padding: 10px;
}

.container_1 {
  display: flex;
  justify-content: center;
  padding: 20px;
}

</style>
