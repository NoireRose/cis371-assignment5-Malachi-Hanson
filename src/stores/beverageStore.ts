import { defineStore } from "pinia";
import type { User } from "firebase/auth";
import type { Unsubscribe } from "firebase/firestore";
import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase";


//ingredient types
export type BaseType = "coffee" | "greenTea" | "blackTea";
export type CreamerType = "none" | "milk" | "cream" | "half";
export type SyrupType = "none" | "vanilla" | "caramel" | "hazelnut";
export type TemperatureType = "hot" | "cold";

//ingredient information from Firestore
export type Ingredient<T extends string> = {
  id: string;
  name: string;
  color: string;
  value: T;
};

//saved beverage information
export type SavedBeverage = {
  id: string;
  uid: string;
  name: string;
  temperature: TemperatureType;
  base: BaseType;
  creamer: CreamerType;
  syrup: SyrupType;
};

//firestore document ID to application value
const baseValues: Record<string, BaseType> = {
  b1: "blackTea",
  b2: "greenTea",
  b3: "coffee",
};

const creamerValues: Record<string, CreamerType> = {
  c1: "none",
  c2: "milk",
  c3: "cream",
  c4: "half",
};

const syrupValues: Record<string, SyrupType> = {
  s1: "none",
  s2: "vanilla",
  s3: "caramel",
  s4: "hazelnut",
};

//keep track of the active Firestore listener
let beverageListener: Unsubscribe | null = null;

export const useBeverageStore = defineStore("beverageStore", {
  state: () => ({
    //ingredient collections
    temps: [
      { id: "hot", name: "Hot" },
      { id: "cold", name: "Cold" },
    ],

    bases: [] as Ingredient<BaseType>[],
    creamers: [] as Ingredient<CreamerType>[],
    syrups: [] as Ingredient<SyrupType>[],

    //current selections
    currentTemp: "hot" as TemperatureType,
    currentBase: "blackTea" as BaseType,
    currentCreamer: "milk" as CreamerType,
    currentSyrup: "caramel" as SyrupType,

    //authentication
    user: null as User | null,

    //beverage information
    beverageName: "",
    savedBeverages: [] as SavedBeverage[],
    currentBeverage: null as SavedBeverage | null,

    //initialization error
    initError: "",
  }),

  actions: {
    //load ingredient collections from Firestore
    async init() {
      try {
        const [baseSnapshot, creamerSnapshot, syrupSnapshot] =
          await Promise.all([
            getDocs(collection(db, "bases")),
            getDocs(collection(db, "creamers")),
            getDocs(collection(db, "syrups")),
          ]);

        this.bases = baseSnapshot.docs.map((document) => {
          const data = document.data();

          return {
            id: document.id,
            name: data.name,
            color: data.color,
            value: baseValues[document.id] as BaseType,
          };
        }).filter((item) => item.value !== undefined);

        this.creamers = creamerSnapshot.docs.map((document) => {
          const data = document.data();

          return {
            id: document.id,
            name: data.name,
            color: data.color,
            value: creamerValues[document.id] as CreamerType,
          };
        }).filter((item) => item.value !== undefined);

        this.syrups = syrupSnapshot.docs.map((document) => {
          const data = document.data();

          return {
            id: document.id,
            name: data.name,
            color: data.color,
            value: syrupValues[document.id] as SyrupType,
          };
        }).filter((item) => item.value !== undefined);

        //set default selections
        this.currentBase = "blackTea";
        this.currentCreamer = "milk";
        this.currentSyrup = "caramel";
        this.currentTemp = "hot";

        this.initError = "";
      } catch (error) {
        console.error("Error loading ingredients:", error);
        this.initError = "Unable to load ingredients from Firestore.";
      }
    },

    //update authentication state and Firestore listener
    setUser(user: User | null) {
      //do not restart the listener if the same user remains signed in
      if (this.user?.uid === user?.uid) {
        this.user = user;
        return;
      }

      //remove the previous listener
      if (beverageListener) {
        beverageListener();
        beverageListener = null;
      }

      this.user = user;

      //clear previous user's beverages
      this.savedBeverages = [];
      this.currentBeverage = null;

      if (!user) {
        return;
      }

      //watch only beverages belonging to this user
      const beverageQuery = query(
        collection(db, "beverages"),
        where("uid", "==", user.uid)
      );

      beverageListener = onSnapshot(
        beverageQuery,
        (snapshot) => {
          const beverages = snapshot.docs.map((document) => {
            return {
              id: document.id,
              ...document.data(),
            } as SavedBeverage;
          });

          this.savedBeverages = beverages;

          //preserve the current selection if it still exists
          const selected = beverages.find(
            (beverage) => beverage.id === this.currentBeverage?.id
          );

          if (selected) {
            this.currentBeverage = selected;
          } else if (beverages.length > 0) {
            this.currentBeverage = beverages[0];
            this.showBeverage(beverages[0]);
          } else {
            this.currentBeverage = null;
          }
        },
        (error) => {
          console.error("Beverage listener error:", error);
        }
      );
    },

    //create and save a beverage
    async makeBeverage(): Promise<string> {
      if (!this.user) {
        return "No user logged in, please sign in first.";
      }

      if (
        !this.beverageName.trim() ||
        !this.currentTemp ||
        !this.bases.some((item) => item.value === this.currentBase) ||
        !this.creamers.some((item) => item.value === this.currentCreamer) ||
        !this.syrups.some((item) => item.value === this.currentSyrup)
      ) {
        return "Please complete all beverage options and the name before making a beverage.";
      }

      try {
        const beverageRef = doc(collection(db, "beverages"));

        const newBeverage: SavedBeverage = {
          id: beverageRef.id,
          uid: this.user.uid,
          name: this.beverageName.trim(),
          temperature: this.currentTemp,
          base: this.currentBase,
          creamer: this.currentCreamer,
          syrup: this.currentSyrup,
        };

        //save beverage to Firestore
        await setDoc(beverageRef, {
          ...newBeverage,
          createdAt: serverTimestamp(),
        });

        //update the interface immediately
        this.currentBeverage = newBeverage;
        this.beverageName = "";

        return `Beverage ${newBeverage.name} made successfully!`;
      } catch (error) {
        console.error("Error saving beverage:", error);
        return "Unable to save beverage. Please try again.";
      }
    },

    //select an existing beverage
    showBeverage(beverage: SavedBeverage) {
      this.currentBeverage = beverage;

      this.currentTemp = beverage.temperature;
      this.currentBase = beverage.base;
      this.currentCreamer = beverage.creamer;
      this.currentSyrup = beverage.syrup;
    },
  },
});
