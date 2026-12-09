import { useState, useEffect } from "react";

const STACK_SIZE = 12;
interface stackprops {
  action: "pop" | "push" | "push all" | null;
  callback: () => void;
}
interface item {
  id: string;
  name: string;
}
const Stack = ({ action, callback }: stackprops) => {
  const [items, setItems] = useState<item[]>([]);

  useEffect(() => {
    if (action === null) return;
    if (action === "push") {
      const newItem: item = {
        id: crypto.randomUUID(),
        name: "item",
      };
      if (items.length < STACK_SIZE) {
        setItems((prev) => [newItem, ...prev]);
        callback();
      }
    }
    if (action === "pop") {
      if (items.length > 0) {
        setItems((prev) => prev.slice(1));
        callback();
      }
    }
    if (action === "push all") {
      let remaining = STACK_SIZE - items.length;
      if (remaining > 0) {
        let newItems = new Array(remaining).fill({
          id: crypto.randomUUID(),
          name: "item",
        });
        setItems((prev) => [...newItems, ...prev]);
        callback();
      }
    }
  }, [action]);
  return (
    <>
      <div
        className="stack-container"
        style={{
          height: "300px",
          width: "80px",
          border: "1px solid black",
          borderTop: "none",
          borderRadius: "5px",
          display: "flex",
          flexDirection: "column",
          gap: "1px",
          justifyContent: "flex-end",
        }}
      >
        {items.map((item: item) => (
          <div
            className="item"
            key={item.id}
            style={{
              height: "15px",
              border: "1px solid #0094ff",
              background: "#0094ff",
              borderRadius: "5px",
              margin: "1px",
            }}
          >
            {" "}
          </div>
        ))}
      </div>
    </>
  );
};
const StackContainer = () => {
  const [action, setAction] = useState<stackprops["action"]>(null);

  const handleClick = (act: stackprops["action"]) => {
    setAction(act);
  };
  const callback = () => {
    setAction(null);
  };
  return (
    <div
      className="main"
      style={{
        height: "100vh",
        background: "white",
        margin: "20px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        gap: "5px",
        border: "1px solid black",
        borderRadius: "5px",
      }}
    >
      <Stack action={action} callback={callback} />
      <button style={{ width: "10%" }} onClick={() => handleClick("pop")}>
        pop
      </button>
      <button style={{ width: "10%" }} onClick={() => handleClick("push")}>
        push
      </button>
      <button style={{ width: "10%" }} onClick={() => handleClick("push all")}>
        push all
      </button>
    </div>
  );
};

export default StackContainer;
