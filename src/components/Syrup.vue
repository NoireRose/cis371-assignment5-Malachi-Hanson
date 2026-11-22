<script setup lang="ts">

type SyrupType = "none" | "vanilla" | "caramel" | "hazelnut";

const syrupColors: Record<SyrupType, string> = {
  none: "transparent",
  vanilla: "#FFEFD5",
  caramel: "#DAA520",
  hazelnut: "#6B4423",
};

const props = defineProps<{
  syrup: SyrupType;
}>();

</script>

<template>
  <div
    class="syrup-layer"
    :style="{
      '--syrup-color': syrupColors[props.syrup]
    }"
  ></div>
</template>
