export default function Cart({ cart, onRemove }) {

    let allProducts = 0;
    cart.forEach((item) => {
        allProducts = allProducts + item.price * item.amount;
    });

    return (
        <aside className="self-start rounded-2xl bg-white p-4 shadow">
            <h2 className="text-xl font-bold">Your cart</h2>
            {cart.length === 0 && <p>Your cart is empty</p>}

            {cart.map((item) => (
                <div key={item.id} className="border-b py-3 flex place-content-between">
                    <p className="flex items-center gap-2">
                        <item.icon className="size-5" /> {item.name} <span>({item.amount})</span>
                    </p>
                    <button className="hover:underline cursor-pointer" onClick={() => onRemove(item.id)}>
                        Remove
                    </button>
                </div>

            ))}

            <h2 className="text-xl font-bold mt-2">Total: ${allProducts}</h2>
        </aside>
    );
}