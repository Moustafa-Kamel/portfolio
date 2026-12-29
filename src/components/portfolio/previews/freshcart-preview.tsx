"use client";

import { useState } from "react";
import { FreshCartView, type FreshCartPreviewProps } from "./freshcart-view";

export function FreshCartPreview(props: FreshCartPreviewProps) {
  return props.mode === "sample" ? <FreshCartView {...props} /> : <InteractiveFreshCart />;
}

function InteractiveFreshCart() {
  const [localQty, setLocalQty] = useState<number[]>([0, 0, 0]);
  const [localShowCart, setLocalShowCart] = useState(false);

  function addItem(idx: number) {
    setLocalQty((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)));
  }

  function removeItem(idx: number) {
    setLocalQty((prev) =>
      prev.map((v, i) => (i === idx ? Math.max(0, v - 1) : v))
    );
  }

  return (
    <FreshCartView
      mode="modal"
      quantities={localQty}
      showCart={localShowCart}
      addItem={addItem}
      removeItem={removeItem}
      setLocalShowCart={setLocalShowCart}
    />
  );
}
