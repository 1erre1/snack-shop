export default function ProductCard({ name, price, image, onAdd }) {
    return (
        <div className="grid gap-2 border border-black bg-white p-4">

            <div className="grid place-items-center border border overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="h-40 w-full object-cover hover:scale-110 transition duration-300"
                />
            </div>

            <h3>{name}</h3>

            <p>${price}</p>

            <button
                className="border bg-white text-black py-2 cursor-pointer hover:bg-black hover:text-white transition duration-100 active:translate-y-1 transition duration-100"
                onClick={onAdd}
            >
                Add to cart
            </button>

        </div>
    );
}
