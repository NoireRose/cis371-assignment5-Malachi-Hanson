
import { defineStore } from "pinia";

import temperatures from "../data/tempretures.json";
import bases from "../data/bases.json";
import creamers from "../data/creamers.json";
import syrups from "../data/syrups.json";

export type BaseType = "coffee" | "greenTea" | "blackTea";
export type CreamerType = "none" | "milk" | "cream" | "half";
export type SyrupType = "none" | "vanilla" | "caramel" | "hazelnut";
export type TemperatureType = "hot" | "cold";

export type SavedBeverage = {
  name: string;
  temperature: TemperatureType;
  base: BaseType;
  creamer: CreamerType;
  syrup: SyrupType;
};

export const useBeverageStore = defineStore("beverageStore", {
  state: () => ({
    temps: temperatures,
    bases: bases,
    creamers: creamers,
    syrups: syrups,

    currentTemp: "hot" as TemperatureType,
    currentBase: "blackTea" as BaseType,
    currentCreamer: "milk" as CreamerType,
    currentSyrup: "caramel" as SyrupType,

    beverageName: "",
    savedBeverages: [] as SavedBeverage[],
  }),

  actions: {
    makeBeverage() {
      if (!this.beverageName.trim()) {
        alert("Please enter a beverage name.");
        return;
      }

      const newBeverage: SavedBeverage = {
        name: this.beverageName.trim(),
        temperature: this.currentTemp,
        base: this.currentBase,
        creamer: this.currentCreamer,
        syrup: this.currentSyrup,
      };

      this.savedBeverages.push(newBeverage);

      this.beverageName = "";
    },

    showBeverage(beverage: SavedBeverage) {
      this.currentTemp = beverage.temperature;
      this.currentBase = beverage.base;
      this.currentCreamer = beverage.creamer;
      this.currentSyrup = beverage.syrup;
    },
  },

  persist: true,
});
