<script setup lang="ts">

import Base from "./Base.vue";
import Creamer from "./Creamer.vue";
import Syrup from "./Syrup.vue";

type BaseType = "coffee" | "greenTea" | "blackTea";
type CreamerType = "none" | "milk" | "cream" | "half";
type SyrupType = "none" | "vanilla" | "caramel" | "hazelnut";

const props = defineProps<{
  base: BaseType;
  creamer: CreamerType;
  syrup: SyrupType;
  temperature: string;
}>();

const hasCreamer = () => props.creamer !== "none";
const hasSyrup = () => props.syrup !== "none";

</script>

<template>
  <div class="mug">

    <div id="condensation">
      <div
        v-for="number in 3"
        :key="number"
        :class="props.temperature === 'hot' ? 'stream' : 'flake'"
      ></div>
    </div>

    <div
      class="carafe"
      :class="{
        'base-only': !hasCreamer() && !hasSyrup(),
        'one-extra-layer': hasCreamer() !== hasSyrup(),
        'two-extra-layers': hasCreamer() && hasSyrup()
      }"
    >

      <Base :beverage="props.base" />

      <Syrup
      v-if="hasSyrup()"
      :syrup="props.syrup"
      />
      
      <Creamer
        v-if="hasCreamer()"
        :creamer="props.creamer"
      />

    </div>
    <slot name="decoration"></slot>

  </div>
</template>
