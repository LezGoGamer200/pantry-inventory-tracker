import { useState } from "react";
import ViewItemsModal from "./modals/viewItemsModal";

function PantryCategoryItem({ item }) {
  const [showItems, setShowItems] = useState(false);

  return (
    <>
      <ViewItemsModal
        show={showItems}
        onClose={() => setShowItems(false)}
        items={item}
      />
      <button
        onClick={() => setShowItems(!showItems)}
        className="flex items-center gap-2"
      >
        <div className="flex items-center">
          <div
            className="w-[25px] h-[25px] rounded-full "
            style={{ backgroundColor: item.color }}
          />
          <h4 className="capitalize">{item.title}</h4>
        </div>
      </button>
    </>
  );
}
export default PantryCategoryItem;
