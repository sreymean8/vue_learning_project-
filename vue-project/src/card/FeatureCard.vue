<template>
  <div class="text-center p-6 space-y-4">
    <div class="mx-auto w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
      <i :class="iconClass" class="text-2xl text-purple-600"></i>
    </div>
    
    <div class="text-gray-500 font-medium">
      {{ title }}
    </div>

    <div class="text-purple-900 text-3xl font-bold">
      {{ value }}
    </div>

    <div class="text-gray-500 mb-6">
      {{ description }}
    </div>
    <p class="text-sm text-gray-600">
      If you are looking for high-quality and reliable banking services. Our Bank card is the best option.
    </p>
  </div>
</template>

<script>
export default {
  name: 'FeatureCard',
  props: {
    iconClass: String,
    title: String,
    value: String,
    description: String,
  }
}
</script>