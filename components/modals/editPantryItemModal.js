import Modal from "@/components/modal";
import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  query,
  updateDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/firebase";

function ViewEditItemsModal({ show, onClose, items, item }) {
  const [pantryItems, setPantryItems] = useState([]);
  const [newItemName, setNewItemName] = useState("");
  const [newItemAmount, setNewItemAmount] = useState(0);
  useEffect(() => {
    const q = query(collection(db, "items"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setPantryItems(items);
    });
    return () => unsubscribe();
  }, []);
  const editItemPt1 = async (updatedItem, itemCategoryId) => {
    try {
      const docRef = doc(db, "items", itemCategoryId);
      await updateDoc(docRef, {
        ...updatedItem,
      });
      setPantryItems((prevItems) => {
        const updatedItems = [...prevItems];
        const pos = updatedItems.findIndex(
          (item) => item.id === itemCategoryId,
        );
        updatedItems[pos].items = [...updatedItem.items];
        return updatedItems;
      });
    } catch (error) {
      throw error;
    }
  };
  const editItemPt2 = async (itemCategoryId, newItem) => {
    try {
      await updateDoc(doc(db, "items", itemCategoryId), { ...newItem });
      setPantryItems((prevState) => {
        const updatedItems = [...prevState];
        const foundIndex = updatedItems.findIndex((item) => {
          return item.id === itemCategoryId;
        });
        updatedItems[foundIndex] = { id: itemCategoryId, ...newItem };
        return updatedItems;
      });
    } catch (error) {
      throw error;
    }
  };
  const editItemHandler = async (it) => {
    try {
      const updatedItems = items.items.filter((i) => i.id !== it.id);
      console.log(updatedItems);
      const updatedItem = {
        items: [...updatedItems],
      };
      console.log(updatedItem);
      await editItemPt1(updatedItem, items.id);
    } catch (error) {
      throw error;
    }
    const item = pantryItems.find((i) => {
      return i.id === items.id;
    });
    const newItem = {
      color: item.color,
      title: item.title,
      items: [
        ...item.items,
        {
          Item_Name: newItemName,
          Amount_Have: +newItemAmount,
          createdAt: new Date(),
          id: uuidv4(),
        },
      ],
    };

    try {
      console.log(items.id);
      await editItemPt2(items.id, newItem);
      setNewItemAmount(0);
      setNewItemName("");
      onClose();
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <Modal show={show} onClose={onClose}>
      <div>
        <h3>Edit Item</h3>
        <p>Currrent Item Name: {item?.Item_Name}</p>
        <label>New Item Name:</label>
        <input
          type="text"
          value={newItemName}
          onChange={(e) => {
            setNewItemName(e.target.value);
            console.log(newItemName);
          }}
          className="border-slate-600 border-2 rounded-2xl"
        />
        <p>Current Amount: {item?.Amount_Have}</p>
        <label>New Amount:</label>
        <input
          type="number"
          value={newItemAmount}
          onChange={(e) => {
            setNewItemAmount(e.target.value);
            console.log(newItemAmount);
          }}
          className="border-slate-600 border-2 rounded-2xl"
        />
      </div>
      <button
        onClick={() => {
          editItemHandler(item);
        }}
        className="border-2 border-green-500 rounded-2xl"
      >
        Save Changes
      </button>
    </Modal>
  );
}
export default ViewEditItemsModal;
