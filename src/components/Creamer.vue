<script setup lang="ts">

type CreamerType = "none" | "milk" | "cream" | "half";

const creamerColors: Record<CreamerType, string> = {
  none: "transparent",
  milk: "AliceBlue",
  cream: "#F5F5DC",
  half: "#FFFACD",
};

const props = defineProps<{
  creamer: CreamerType;
}>();

</script>

<template>
  <div
    class="creamer-layer"
    :style="{ backgroundColor: creamerColors[props.creamer] }"
  >
    <div class="foam">
      <div class="foam-bubble"></div>
      <div class="foam-bubble"></div>
      <div class="foam-bubble"></div>
      <div class="foam-bubble"></div>
      <div class="foam-bubble"></div>
    </div>
  </div>
</template>
