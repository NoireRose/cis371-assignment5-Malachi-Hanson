<script setup lang="ts">

type BaseType = "coffee" | "greenTea" | "blackTea";

const props = defineProps<{
  beverage: BaseType;
}>();

const baseColors: Record<BaseType, string> = {
  coffee: "#6F4E37",
  greenTea: "#C8E6C9",
  blackTea: "#8B4513",
};

</script>

<template>
  <div
    class="base-layer"
    :style="{ backgroundColor: baseColors[props.beverage] }"
    :aria-label="props.beverage"
  ></div>
</template>
