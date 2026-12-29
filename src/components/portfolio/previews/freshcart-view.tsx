import { SAMPLE_PRODUCTS } from "./preview-data";

export interface FreshCartPreviewProps {
  mode: "sample" | "modal";
  quantities?: readonly number[];
  showCart?: boolean;
}

export function FreshCartView({
  mode,
  quantities,
  showCart = false,
  addItem,
  removeItem,
  setLocalShowCart,
}: FreshCartPreviewProps & {
  addItem?: (index: number) => void;
  removeItem?: (index: number) => void;
  setLocalShowCart?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const isSample = mode === "sample";
  const qty = quantities ?? [0, 0, 0];
  const total = qty.reduce((sum, n) => sum + n, 0);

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
          onClick={isSample ? undefined : () => setLocalShowCart?.((open) => !open)}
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
                <img
                  src={product.image}
                  srcSet={`${product.image.replace(".webp", "-132.webp")} 1x, ${product.image} 2x`}
                  width={264}
                  height={360}
                  loading="lazy"
                  alt=""
                />
                <b>{product.name}</b>
                <button
                  type="button"
                  className="pf-buy"
                  onClick={isSample ? undefined : () => addItem?.(i)}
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
                    <img
                      src={product.image.replace(".webp", "-132.webp")}
                      width={132}
                      height={180}
                      alt=""
                    />
                    <b>{product.name}</b>
                    <button
                      type="button"
                      aria-label={`Remove one ${product.name}`}
                      onClick={isSample ? undefined : () => removeItem?.(i)}
                    >
                      −
                    </button>
                    <span>{qty[i]}</span>
                    <button
                      type="button"
                      aria-label={`Add one ${product.name}`}
                      onClick={isSample ? undefined : () => addItem?.(i)}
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
