import { Link, NavLink } from 'react-router';
import heroimg from "../assets/denbeam.png";

export default function Home() {
    return (
        <div className="bg-white p-10 text-black flex items-center justify-between gap-10">
            <div className="w-1/2 ml-10">
                <h2 className="text-5xl font-bold">
                    Snacks for a good day
                </h2>
                <p className="mb-7 text-xl">
                    Explore food in Denji's Fridge
                </p>
                <Link to="/shop" className="mt-5 bg-black border text-white px-4 py-2 hover:bg-white hover:text-black transition duration-100">
                    See our snacks
                </Link>
            </div>

            <div className='w-1/2 flex justify-center'>
                <img className="w-95 h-auto object-contain hover:scale-105 transition duration-300" src={heroimg} alt="DenBeam" />
            </div>
        </div>

    );
}
