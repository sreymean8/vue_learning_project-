<script setup lang="ts">
import ScreenOne from './views/ScreenOne.vue';
import ScreenTwo from './views/ScreenTwo.vue';
import ScreenThere from './views/Screenthere.vue';
import Screenfour from './views/Screenfour.vue';
import Screenfive from './views/Screenfive.vue';
</script>

<template>
  <div class="container">
    <h1>Hello </h1>
    <ScreenOne class="screen" />
    <ScreenTwo class="screen" />
    <ScreenThere class="screen" />
    <Screenfour class="screen" />
    <Screenfive class="screen" />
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
</style>
