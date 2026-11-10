import { useState, useContext, useRef } from "react";
import { pantryContext } from "@/lib/store/inventory-context";
import { v4 as uuidv4 } from "uuid";
import Modal from "@/components/modal";

function AddPantryItemModal({ show, onClose }) {
  const [item, setItem] = useState("");
  const [itemsAmount, setItemAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCreateCategory, setShowCreateCategory] = useState(false);

  const { pantryItems, addPantryItem, addCategory } = useContext(pantryContext);

  const titleRef = useRef();
  const colorRef = useRef();

  const addItemHandler = async () => {
    const item = pantryItems.find((i) => {
      return i.id === selectedCategory;
    });
    const newItem = {
      color: item.color,
      title: item.title,
      totalItems: item.totalItems + itemsAmount,
      items: [
        ...item.items,
        {
          totalItems: +itemsAmount,
          createdAt: new Date(),
          id: uuidv4(),
        },
      ],
    };
    try {
      await addPantryItem(selectedCategory, newItem);
      console.log(newItem);
      setItemAmount(0);
      setItem("");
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
      await addCategory({ title, color, totalItems: 0 });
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
          value={item}
          onChange={(i) => {
            setItem(i.target.value);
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
      {item !== "" && itemsAmount > 0 && (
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
          {item !== "" && showCreateCategory && (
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
      {item !== "" && itemsAmount > 0 && selectedCategory && (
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
