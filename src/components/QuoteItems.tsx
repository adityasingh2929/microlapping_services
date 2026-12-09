"use client";
import { PRODUCTS } from "@/lib/products";
import { useQuoteList } from "./quote-store";
export default function QuoteItems() {
  const { items, remove, quantity } = useQuoteList();
  return <div className="quote-items"><h3>Selected products ({items.length})</h3>
    {!items.length && <p>Your quote list is empty. You can also enquire without selecting a product.</p>}
    {items.map(item => <div key={item.id} className="quote-item"><span>{PRODUCTS.find(p => p.id === item.id)!.name}</span>
      <label>Quantity <input aria-label={`Quantity for ${PRODUCTS.find(p => p.id === item.id)!.name}`} type="number" min="1" max="9999" value={item.quantity} onChange={e => quantity(item.id, Number(e.target.value))} /></label>
      <button type="button" onClick={() => remove(item.id)} aria-label={`Remove ${PRODUCTS.find(p => p.id === item.id)!.name}`}>Remove</button></div>)}
  </div>;
}
