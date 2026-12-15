import Modal from "@/components/modal";
import ViewEditItemsModal from "@/components/modals/editPantryItemModal";
import { useState, useEffect } from "react";
import {
  collection,
  query,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

function ViewItemsModal({ show, onClose, items }) {
  const [pantryItems, setPantryItems] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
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
  const deleteItem = async (updatedItem, itemCategoryId) => {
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
  const deleteItemCategory = async (itemCategoryId) => {
    try {
      const docRef = doc(db, "items", itemCategoryId);
      await deleteDoc(docRef);
      setPantryItems((prevItems) => {
        const updatedItems = prevItems.filter(
          (item) => item.id !== itemCategoryId,
        );
        return [...updatedItems];
      });
    } catch (error) {
      throw error;
    }
  };
  const deleteItemHandler = async (item) => {
    try {
      const updatedItems = items.items.filter((i) => i.id !== item.id);
      console.log(updatedItems);
      const updatedItem = {
        items: [...updatedItems],
      };
      console.log(updatedItem);
      await deleteItem(updatedItem, items.id);
    } catch (error) {
      throw error;
    }
  };
  const deleteItemCategoryHandler = async () => {
    try {
      await deleteItemCategory(items.id);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      <ViewEditItemsModal
        show={showEditModal}
        onClose={() => setShowEditModal(!showEditModal)}
        items={items}
        item={editItem}
      />
      <Modal show={show} onClose={onClose}>
        <div>
          <div className="flex justify-between items-center gap-2">
            <h3>Items in {items.title}</h3>
            <button
              className="border-red-500 border-2 rounded-2xl"
              onClick={deleteItemCategoryHandler}
            >
              Delete Category
            </button>
          </div>
          <ul>
            {items.items.map((it) => (
              <li
                key={it.id}
                className="flex justify-between items-center gap-2"
              >
                <div>
                  {it.Item_Name}: {it.Amount_Have}
                </div>
                <div>
                  <button
                    className="border-2 border-amber-300 rounded-2xl"
                    onClick={() => {
                      console.log(it);
                      setEditItem(it);
                      setShowEditModal(!showEditModal);
                      onClose(false);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="border-red-500 border-2 rounded-2xl"
                    onClick={() => {
                      deleteItemHandler(it);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Modal>
    </>
  );
}
export default ViewItemsModal;
