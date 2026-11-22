import { defineStore } from "pinia";

import temperatures from "../data/tempretures.json";
import bases from "../data/bases.json";
import creamers from "../data/creamers.json";
import syrups from "../data/syrups.json";

export const useBeverageStore = defineStore("beverageStore", {
  state: () => ({
    temps: temperatures,
    bases: bases,
    creamers: creamers,
    syrups: syrups,

    currentTemp: "hot",
    currentBase: "blackTea",
    currentCreamer: "milk",
    currentSyrup: "caramel",

    beverageName: "",
    savedBeverages: [] as any[],
  }),

  actions: {
    makeBeverage() {
      if (!this.beverageName.trim()) {
        alert("Please enter a beverage name.");
        return;
      }

      const newBeverage = {
        name: this.beverageName,
        temperature: this.currentTemp,
        base: this.currentBase,
        creamer: this.currentCreamer,
        syrup: this.currentSyrup,
      };

      this.savedBeverages.push(newBeverage);

      this.beverageName = "";
    },

    showBeverage(beverage: any) {
      this.currentTemp = beverage.temperature;
      this.currentBase = beverage.base;
      this.currentCreamer = beverage.creamer;
      this.currentSyrup = beverage.syrup;
    },
  },

  persist: true,
});
