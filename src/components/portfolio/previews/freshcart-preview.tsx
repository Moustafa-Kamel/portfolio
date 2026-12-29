"use client";

import { useState } from "react";
import { SAMPLE_PRODUCTS } from "./preview-data";

interface FreshCartPreviewProps {
  mode: "sample" | "modal";
  quantities?: readonly number[];
  showCart?: boolean;
}

export function FreshCartPreview({
  mode,
  quantities: controlledQty,
  showCart: controlledShowCart,
}: FreshCartPreviewProps) {
  const [localQty, setLocalQty] = useState<number[]>([0, 0, 0]);
  const [localShowCart, setLocalShowCart] = useState(false);

  const isSample = mode === "sample";
  const qty = isSample ? (controlledQty ?? [0, 0, 0]) : localQty;
  const showCart = isSample ? (controlledShowCart ?? false) : localShowCart;
  const total = qty.reduce((sum, n) => sum + n, 0);

  function addItem(idx: number) {
    setLocalQty((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)));
  }

  function removeItem(idx: number) {
    setLocalQty((prev) =>
      prev.map((v, i) => (i === idx ? Math.max(0, v - 1) : v))
    );
  }

  return (
    <div
      className={`pf-sandbox pf-app-freshcart ${
        isSample ? "is-sample" : "is-modal"
      }`}
    >
      <div className="pf-small-bar">
        <b>FreshCart</b>
        <small>Products</small>
        <button
          type="button"
          className="pf-cart-btn"
          onClick={() => setLocalShowCart((open) => !open)}
        >
          {showCart ? "← Shop" : `Cart · ${total}`}
        </button>
      </div>

      {!showCart ? (
        <>
          <h4>Shop products</h4>
          <div className="pf-goods">
            {SAMPLE_PRODUCTS.map((product, i) => (
              <div key={product.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt="" />
                <b>{product.name}</b>
                <button
                  type="button"
                  className="pf-buy"
                  onClick={() => addItem(i)}
                >
                  {qty[i] > 0 ? `Added · ${qty[i]} +` : "+ Add to cart"}
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <h4>Your cart</h4>
          {total > 0 ? (
            <div>
              {SAMPLE_PRODUCTS.map((product, i) =>
                qty[i] > 0 ? (
                  <div key={product.name} className="pf-cart-row">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt="" />
                    <b>{product.name}</b>
                    <button
                      type="button"
                      aria-label={`Remove one ${product.name}`}
                      onClick={() => removeItem(i)}
                    >
                      −
                    </button>
                    <span>{qty[i]}</span>
                    <button
                      type="button"
                      aria-label={`Add one ${product.name}`}
                      onClick={() => addItem(i)}
                    >
                      +
                    </button>
                  </div>
                ) : null
              )}
            </div>
          ) : (
            <p className="pf-cart-empty">Your cart is empty.</p>
          )}
        </>
      )}
    </div>
  );
}
