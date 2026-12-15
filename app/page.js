"use client";
import Image from "next/image";
import AddPantryItemModal from "@/components/modals/addPantryItemModal";
import PantryCategoryItem from "@/components/pantryCategoryItem";
import ItemsModal from "@/components/modals/itemsModal";
import { useEffect, useState, useContext } from "react";
import {
  collection,
  query,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import SignIn from "@/components/signIn";
import { authContext } from "@/lib/store/auth-context";
const Collection = "items";

export default function Home() {
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const [pantryItems, setPantryItems] = useState([]);
  const { user, loading } = useContext(authContext);
  //console.log(pantryItems);
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "items"), where("uid", "==", user.uid));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setPantryItems(items);
    });
    return () => unsubscribe();
  }, [user]);
  if (!user) {
    return <SignIn />;
  }
  return (
    <>
      <main>
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-3xl">Pantry Inventory Tracker</h1>

          <div>
            <AddPantryItemModal
              show={showAddItemModal}
              onClose={setShowAddItemModal}
            />
            {/* <ItemsModal show={showItemsModal} onClose={setShowItemsModal} /> */}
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
            <div className="flex flex-col items-center">
              <label className="font-bold underline text-lg">
                Item Categories:
              </label>
              {pantryItems.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 border-2 border-slate-600 rounded-2xl p-2 m-2"
                  >
                    <PantryCategoryItem item={item} />
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
