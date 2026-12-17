export default function ProductCard({ name, price, icon, onAdd }) {
    const Icon = icon;

    return (
        <div className="grid gap-2 rounded-2xl bg-white p-4 shadow">
            <div className="grid place-items-center rounded-xl bg-orange-100 py-6 text-orange-600">
                <Icon className="size-12" />
            </div>
            <h3>{name}</h3>
            <p>${price}</p>
            <button className="rounded-lg bg-orange-600 py-2 text-white cursor-pointer" onClick={onAdd}>
                Add to cart
            </button>
        </div>
    );
}