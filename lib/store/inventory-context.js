"use client";
import { createContext, useState, useEffect, useContext } from "react";

//Firebase
import { db } from "@/lib/firebase/index";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
export const pantryContext = createContext({
  pantryItems: [],
  addPantryItem: async () => {},
  deletePantryItem: async () => {},
  deleteCategory: async () => {},
  addCategory: async () => {},
});

export default function PantryInventoryContextProvider({ children }) {
  const [pantryItems, setPantryItems] = useState([]);

  const addCategory = async (category) => {
    try {
      const collectionRef = collection(db, "items");
      
      const docSnap = await addDoc(collectionRef, {
        ...category,
        items: [],
      });
      setPantryItems((prev) => {
        return [
          ...prev,
          {
            id: docSnap.id,
            items: [],
            ...category,
          },
        ];
      });
    } catch (error) {
      throw error;
    }
  };

  const addPantryItem = async (categoryId, newItem) => {
    const docRef = doc(db, "items", categoryId);
    try {
      await updateDoc(docRef, { ...newItem });
      //Update State
      setPantryItems((prev) => {
        const updatedItems = [...prev];
        const foundIndex = updatedItems.findIndex((item) => {
          return item.id === categoryId;
        });
        updatedItems[foundIndex] = { id: categoryId, ...newItem };
        return updatedItems;
      });
    } catch (error) {
      throw error;
    }
  };

  const deletePantryItem = async (updatedItem, categoryId) => {
    try {
      const docRef = doc(db, "items", categoryId);
      await deleteDoc(docRef, {
        ...updatedItem,
      });
      setPantryItems((prev) => {
        const updatedItems = [...prev];
        const pos = updatedItems.findIndex((item) => item.id === categoryId);
        updatedItems[pos].items = [...updatedItem.items];

        return updatedItems;
      });
    } catch (error) {
      throw error;
    }
  };

  const deleteCategory = async (categoryId) => {
    try {
      const docRef = doc(db, "items", categoryId);
      await deleteDoc(docRef);

      setPantryItems((prev) => {
        const updatedItems = prev.filter((item) => item.id !== categoryId);

        return [...updatedItems];
      });
    } catch (error) {
      throw error;
    }
  };

  const values = {
    pantryItems,
    addCategory,
    addPantryItem,
    deletePantryItem,
    deleteCategory,
  };
  useEffect(() => {
    const getItemData = async () => {
      const collectionRef = collection(db, "items");
      const docsSnap = await getDocs(collectionRef);
      const data = docsSnap.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data(),
        };
      });
      setPantryItems(data);
    };

    getItemData();
  }, []);
  return (
    <pantryContext.Provider value={values}>{children}</pantryContext.Provider>
  );
}
