"use client";
import Image from "next/image";
import AddPantryItemModal from "@/components/modals/addPantryItemModal";
import ItemsModal from "@/components/modals/itemsModal";
import { useState } from "react";
import { db } from "@/lib/firebase";
import { pantryContext } from "@/lib/store/inventory-context";
import { useContext } from "react";
const dummyItems = [
  {
    id: 1,
    title: "Item 1",
    items: 10,
  },
];

export default function Home() {
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const { pantryItems, setPantryItems } = useContext(pantryContext);
  console.log(pantryItems);
  return (
    <>
      <main>
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-3xl">Pantry Inventory Tracker</h1>
        </div>
        <div>
          <AddPantryItemModal
            show={showAddItemModal}
            onClose={setShowAddItemModal}
          />
          <ItemsModal show={showItemsModal} onClose={setShowItemsModal} />
        </div>
        <section className="flex flex-col items-center">
          <div>
            <button
              onClick={() => setShowAddItemModal(true)}
              className="border-slate-600 border-2 rounded-2xl"
            >
              show add Items
            </button>
          </div>
          <div>
            <label>Item Locations:</label>
            {pantryItems.map((item) => {
              console.log(item);
              return (
                <div key={item.id}>
                  <p>{item.title}</p>
                  <p>{item.items}</p>
                  <p>{item.color}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
