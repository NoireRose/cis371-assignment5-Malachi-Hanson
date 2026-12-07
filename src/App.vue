
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";
import { auth, googleProvider } from "./firebase";


const beverageStore = useBeverageStore();
//message displayed to the user
const message = ref("");

//authentication loading state
const authLoading = ref(true);

//listen for login and logout changes
let unsubscribeAuth: (() => void) | undefined;
onMounted(() => {
  unsubscribeAuth = onAuthStateChanged(auth, (user) => {
    beverageStore.setUser(user);
    authLoading.value = false;
  });
});

//remove authentication listener when component is destroyed
onBeforeUnmount(() => {
  if (unsubscribeAuth) {
    unsubscribeAuth();
  }
});

//Google Sign-In
async function withGoogle() {
  message.value = "";

  try {
    await signInWithPopup(auth, googleProvider);
    message.value = "Successfully signed in!";
  } catch (error) {
    console.error("Google sign-in error:", error);
    message.value = "Google sign-in failed. Please try again.";
  }
}

//sign out
async function logout() {
  message.value = "";

  try {
    await signOut(auth);
    message.value = "You have signed out.";
  } catch (error) {
    console.error("Sign-out error:", error);
    message.value = "Unable to sign out. Please try again.";
  }
}

//make a beverage
async function makeBeverage() {
  message.value = await beverageStore.makeBeverage();
}
</script>

<template>
  <main class="app-container">

    <h1>Beverage Maker</h1>
    <p class="subtitle">Customize your favorite beverage!</p>

    <!-- Authentication -->
    <section class="selection-group">

      <div v-if="authLoading">
        Checking login status...
      </div>

      <div v-else-if="!beverageStore.user">

        <p>Please sign in to create and save beverages.</p>

        <button @click="withGoogle">
          Sign in with Google
        </button>

      </div>

      <div v-else>

        <p>
          Signed in as:
          <strong>
            {{ beverageStore.user.displayName ||
              beverageStore.user.email }}
          </strong>
        </p>

        <button @click="logout">
          Sign Out
        </button>

      </div>

    </section>

    <!-- Status messages -->
    <p v-if="message" role="status">
      {{ message }}
    </p>

    <p v-if="beverageStore.initError" role="alert">
      {{ beverageStore.initError }}
    </p>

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

        <label
          class="choice"
          v-for="base in beverageStore.bases"
          :key="base.id"
        >
          <input
            type="radio"
            :value="base.value"
            v-model="beverageStore.currentBase"
          />
          <span class="pill">{{ base.name }}</span>
        </label>

      </div>
    </section>

    <!-- Creamer selection -->
    <section class="selection-group">
      <h2>Creamer</h2>

      <div class="choices">

        <label
          class="choice"
          v-for="creamer in beverageStore.creamers"
          :key="creamer.id"
        >
          <input
            type="radio"
            :value="creamer.value"
            v-model="beverageStore.currentCreamer"
          />
          <span class="pill">{{ creamer.name }}</span>
        </label>

      </div>
    </section>

    <!-- Syrup selection -->
    <section class="selection-group">
      <h2>Syrup</h2>

      <div class="choices">

        <label
          class="choice"
          v-for="syrup in beverageStore.syrups"
          :key="syrup.id"
        >
          <input
            type="radio"
            :value="syrup.value"
            v-model="beverageStore.currentSyrup"
          />
          <span class="pill">{{ syrup.name }}</span>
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

      <button
        @click="makeBeverage"
        :disabled="!beverageStore.user || authLoading"
      >
        🍺 Make Beverage
      </button>

    </section>

    <!-- Saved beverages -->
    <section
      v-if="
        beverageStore.user &&
        beverageStore.savedBeverages.length > 0
      "
      id="beverage-container"
      style="margin-top: 20px"
    >

      <h2>Saved Beverages</h2>

      <div class="choices">

        <label
          class="choice"
          v-for="beverage in beverageStore.savedBeverages"
          :key="beverage.id"
        >
          <input
            type="radio"
            name="savedBeverage"
            :checked="
              beverageStore.currentBeverage?.id === beverage.id
            "
            @change="beverageStore.showBeverage(beverage)"
          />

          <span class="pill">
            {{ beverage.name }}
          </span>

        </label>

      </div>

    </section>

  </main>
</template>
