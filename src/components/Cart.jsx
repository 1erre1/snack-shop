
import { Trash } from "lucide-react";

export default function Cart({ cart, onRemove }) {

    let allProducts = 0;
    cart.forEach((item) => {
        allProducts += item.price * item.amount;
    });

    return (
        <aside className="self-start bg-white mt-5 w-full">

            {/* Cart title */}
            <h2 className="text-5xl p-4">
                Your cart
            </h2>

            {cart.length === 0 && (
                <p className="p-4">Your cart is empty</p>
            )}

            {cart.length > 0 && (
                <>
                    <div className="grid grid-cols-[2fr_1fr_1fr_1fr] px-4 py-3 border-b">
                        <div></div>
                        <p className="text-center">Price</p>
                        <p className="text-center">Quantity</p>
                        <p className="text-right">Total</p>
                    </div>

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center border-b py-4 px-4">
                            <div className="flex items-center gap-4">
                                <item.icon className="size-10 shrink-0" />

                                <div className="grid gap-2">
                                    <p>{item.name}</p>

                                    <button
                                        className="flex items-center gap-1 text-xs hover:underline cursor-pointer"
                                        onClick={() => onRemove(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            <p className="text-center">
                                ${item.price.toFixed(2)}
                            </p>

                            {/* Quantity */}
                            <p className="text-center">
                                {item.amount}
                            </p>

                            {/* Total */}
                            <p className="text-right">
                                ${(item.price * item.amount).toFixed(2)}
                            </p>

                        </div>
                    ))}

                    {/* Subtotal */}
                    <div className="grid grid-cols-[2fr_1fr_1fr_1fr] px-4 py-5">
                        <div className="col-span-2"></div>

                        <p className="text-right">Total</p>

                        <p className="text-right">
                            ${allProducts.toFixed(2)}
                        </p>
                    </div>
                </>
            )}

        </aside>
    );
}
