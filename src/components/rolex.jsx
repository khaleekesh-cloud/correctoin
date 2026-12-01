import React from 'react'
import { rolex } from '../Data/data'

const Rolex = () => {
    return (
        <section className="bg-black text-white px-6 py-20 md:px-16">

            <div className="max-w-7xl mx-auto">

                <div className="mb-12">
                    <p className="text-amber-500 text-xs tracking-[0.4em] uppercase mb-4">
                        Timeless Luxury
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif">
                        Rolex <span className="text-amber-500">Collection</span>
                    </h2>

                    <p className="text-gray-400 mt-4 max-w-xl">
                        Discover exceptional timepieces that combine precision,
                        elegance and outstanding craftsmanship.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {rolex.map((item) => (
                        <div key={item.id}
                            className="group bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden hover:border-amber-500 transition duration-500">

                            <div className="relative h-87.5 bg-zinc-900 overflow-hidden">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain p-4 group-hover:scale-110 transition duration-700"
                                />

                                <span className="absolute top-5 left-5 bg-black border border-amber-500/50 text-amber-400 text-xs px-4 py-2 tracking-widest">
                                    {item.tag}
                                </span>

                            </div>

                            <div className="p-6">

                                <p className="text-amber-500 text-xs uppercase tracking-widest mb-3">
                                    {item.brand}
                                </p>

                                <h3 className="text-xl font-serif mb-3 group-hover:text-amber-400">
                                    {item.name}
                                </h3>

                                <p className="text-gray-500 text-sm leading-6 min-h-12">
                                    {item.description}
                                </p>

                                <div className="border-t border-zinc-800 mt-6 pt-5 flex justify-between items-center">

                                    <h4 className="text-2xl font-light">
                                        {item.price}
                                    </h4>

                                    <button className="border border-amber-500 text-amber-400 px-4 py-3 text-xs uppercase hover:bg-amber-500 hover:text-black transition">
                                        View Details
                                    </button>

                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Rolex;