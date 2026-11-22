<script setup lang="ts">
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";

const beverageStore = useBeverageStore();
</script>

<template>
  <main class="app-container">

    <h1>Beverage Maker</h1>
    <p class="subtitle">Customize your favorite beverage!</p>

    <!-- Beverage visualization -->
    <Beverage
      :base="beverageStore.currentBase"
      :creamer="beverageStore.currentCreamer"
      :syrup="beverageStore.currentSyrup"
      :temperature="beverageStore.currentTemp"
    >
      <template #decoration>
        <span class="mug-label">CUSTOM BLEND</span>
      </template>
    </Beverage>

    <!-- Temperature selection -->
    <section class="selection-group">
      <h2>Temperature</h2>

      <div class="choices">
        <label class="choice">
          <input
            type="radio"
            value="hot"
            v-model="beverageStore.currentTemp"
          />
          <span class="pill">Hot</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="cold"
            v-model="beverageStore.currentTemp"
          />
          <span class="pill">Cold</span>
        </label>
      </div>
    </section>

    <!-- Base beverage selection -->
    <section class="selection-group">
      <h2>Base Beverage</h2>

      <div class="choices">
        <label class="choice">
          <input
            type="radio"
            value="coffee"
            v-model="beverageStore.currentBase"
          />
          <span class="pill">Coffee</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="greenTea"
            v-model="beverageStore.currentBase"
          />
          <span class="pill">Green Tea</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="blackTea"
            v-model="beverageStore.currentBase"
          />
          <span class="pill">Black Tea</span>
        </label>
      </div>
    </section>

    <!-- Creamer selection -->
    <section class="selection-group">
      <h2>Creamer</h2>

      <div class="choices">
        <label class="choice">
          <input
            type="radio"
            value="none"
            v-model="beverageStore.currentCreamer"
          />
          <span class="pill">No Creamer</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="milk"
            v-model="beverageStore.currentCreamer"
          />
          <span class="pill">Milk</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="cream"
            v-model="beverageStore.currentCreamer"
          />
          <span class="pill">Cream</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="half"
            v-model="beverageStore.currentCreamer"
          />
          <span class="pill">Half & Half</span>
        </label>
      </div>
    </section>

    <!-- Syrup selection -->
    <section class="selection-group">
      <h2>Syrup</h2>

      <div class="choices">
        <label class="choice">
          <input
            type="radio"
            value="none"
            v-model="beverageStore.currentSyrup"
          />
          <span class="pill">No Syrup</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="vanilla"
            v-model="beverageStore.currentSyrup"
          />
          <span class="pill">Vanilla</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="caramel"
            v-model="beverageStore.currentSyrup"
          />
          <span class="pill">Caramel</span>
        </label>

        <label class="choice">
          <input
            type="radio"
            value="hazelnut"
            v-model="beverageStore.currentSyrup"
          />
          <span class="pill">Hazelnut</span>
        </label>
      </div>
    </section>

    <!-- Save custom beverage -->
    <section class="selection-group">
      <h2>Save Your Beverage</h2>

      <input
        type="text"
        placeholder="Name"
        v-model="beverageStore.beverageName"
      />

      <button @click="beverageStore.makeBeverage()">
        🍺 Make Beverage
      </button>
    </section>

    <!-- Saved beverages -->
    <div id="beverage-container" style="margin-top: 20px">
      <h2>Saved Beverages</h2>

      <button
        v-for="(beverage, index) in beverageStore.savedBeverages"
        :key="index"
        @click="beverageStore.showBeverage(beverage)"
      >
        {{ beverage.name }}
      </button>
    </div>

  </main>
</template>
