import { useState, useContext, useRef, useEffect } from "react";
import {
  collection,
  query,
  onSnapshot,
  updateDoc,
  addDoc,
  doc,
  getDoc,
  getDocs,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { v4 as uuidv4 } from "uuid";
import Modal from "@/components/modal";
import { authContext } from "@/lib/store/auth-context";

function AddPantryItemModal({ show, onClose }) {
  const [itemsName, setItemsName] = useState("");
  const [itemsAmount, setItemAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { user } = useContext(authContext);
  const [showCreateCategory, setShowCreateCategory] = useState(false);
  const [pantryItems, setPantryItems] = useState([]);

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

  const addCategory = async (category) => {
    try {
      const docsSnap = await addDoc(collection(db, "items"), {
        uid: user.uid,
        ...category,
        items: [],
      });
      setPantryItems((prevItems) => {
        return [
          ...prevItems,
          {
            id: docsSnap.id,
            uid: user.uid,
            items: [],
            ...category,
          },
        ];
      });
    } catch (error) {
      throw error;
    }
  };
  const addPantryItem = async (itemCategoryId, newItem) => {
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

  const titleRef = useRef();
  const colorRef = useRef();

  const addItemHandler = async () => {
    const item = pantryItems.find((i) => {
      return i.id === selectedCategory;
    });
    const newItem = {
      color: item.color,
      title: item.title,
      items: [
        ...item.items,
        {
          Item_Name: itemsName,
          Amount_Have: +itemsAmount,
          createdAt: new Date(),
          id: uuidv4(),
        },
      ],
    };
    try {
      await addPantryItem(selectedCategory, newItem);
      setItemAmount(0);
      setItemsName("");
      setSelectedCategory(null);
      onClose();
    } catch (error) {
      console.log(error.message);
    }
  };

  const addCategoryHandler = async () => {
    const title = titleRef.current.value;
    const color = colorRef.current.value;
    console.log("clicked!");
    try {
      await addCategory({ title, color });
      setShowCreateCategory(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Modal show={show} onClose={onClose}>
      <div className="flex flex-col gap-2">
        <label>Enter item name...</label>
        <input
          type="text"
          placeholder="Enter Item Name"
          value={itemsName}
          onChange={(i) => {
            setItemsName(i.target.value);
          }}
          className="border-slate-600 border-2 rounded-2xl"
        />
        <label>Enter amount of items...</label>
        <input
          type="number"
          placeholder="Enter Amount of Items"
          value={itemsAmount}
          onChange={(i) => {
            setItemAmount(i.target.value);
          }}
          className="border-slate-600 border-2 rounded-2xl"
        />
      </div>

      {/* Item Categories */}
      {itemsName !== "" && itemsAmount > 0 && (
        <div>
          <div>
            <h3>Select Item Category</h3>
            <button
              onClick={() => setShowCreateCategory(true)}
              className="border-slate-600 border-2 rounded-2xl"
            >
              Create New Category
            </button>
          </div>
          {itemsName !== "" && showCreateCategory && (
            <div>
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  placeholder="Enter Title"
                  ref={titleRef}
                  className="border-slate-600 border-2 rounded-2xl"
                />
                <label>Pick a Color:</label>
                <input
                  type="color"
                  className="w-24 h-10"
                  ref={colorRef}
                ></input>
              </div>
              <button
                onClick={addCategoryHandler}
                className="border-slate-600 border-2 rounded-2xl"
              >
                Add Category
              </button>
              <button
                onClick={() => setShowCreateCategory(false)}
                className="border-slate-600 border-2 rounded-2xl"
              >
                Cancel
              </button>
            </div>
          )}
          {pantryItems.map((item) => {
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedCategory(item.id);
                  console.log(item.id);
                }}
              >
                <div
                  style={{
                    boxShadow:
                      item.id === selectedCategory ? "1px 1px 4px" : "none",
                  }}
                  className="flex items-center justify-between px-4 py-4 bg-slate-700 rounded-3xl"
                >
                  <div className="flex items-center gap-2">
                    {/* Colored Circle */}
                    <div
                      className="w-[25px] h-[25px] rounded-full"
                      style={{
                        backgroundColor: item.color,
                      }}
                    />
                    <h4 className="capitalize">{item.title}</h4>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
      {itemsName !== "" && itemsAmount > 0 && selectedCategory && (
        <button
          className="border-slate-600 border-2 rounded-2xl"
          onClick={addItemHandler}
        >
          Add Item
        </button>
      )}
    </Modal>
  );
}
export default AddPantryItemModal;
