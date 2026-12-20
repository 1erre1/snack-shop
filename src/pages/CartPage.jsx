
import Cart from "../components/Cart";

export default function CartPage({cart, removeItem }) {
    return (
        <main className="">
            <Cart cart={cart} onRemove={removeItem} />
        </main>
    );
}