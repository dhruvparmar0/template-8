import { FiShoppingBag } from 'react-icons/fi'
import Image from "next/image";
import siteSettings from "../../../settings/site_setting_offline.json";
import { LuEye } from 'react-icons/lu';
import { FaRegHeart } from 'react-icons/fa';
import { IoLayersOutline } from 'react-icons/io5';

const ProductCard = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 space-y-6">
            {siteSettings.productCard.map((product) => (
                <div key={product.id} className="group text-center space-y-2 transition-all duration-[500ms] ease-[cubic-bezier(0.15,0.75,0.5,1)] transform-gpu hover:scale-[1.1] opacity-100 p-1 hover:p-4 hover:shadow-2xl bg-white cursor-pointer">
                    <div className="relative overflow-hidden">
                        {product.isOnSale && (
                            <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1">SALE</span>
                        )}
                        {/* Heart & Layers Icons */}
                        <div className="absolute top-4 right-2 space-y-2">
                            {/* Mobile: always visible */}
                            <div className="flex flex-col gap-2 md:hidden">
                                <button className="bg-white p-2 rounded-full shadow hover:text-green-300">
                                    <FaRegHeart size={16} />
                                </button>
                                <button className="bg-white p-2 rounded-full shadow hover:text-green-300">
                                    <IoLayersOutline size={16} />
                                </button>
                            </div>

                            {/* Desktop: only on hover */}
                            <div className="hidden md:flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button className="bg-white p-2 rounded-full shadow hover:text-green-300">
                                    <FaRegHeart size={16} />
                                </button>
                                <button className="bg-white p-2 rounded-full shadow hover:text-green-300">
                                    <IoLayersOutline size={16} />
                                </button>
                            </div>
                        </div>
                        <Image
                            src={product.image}
                            alt={product.title}
                            width={300}
                            height={400}
                            className="w-full h-auto object-covertransition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Bottom Buttons - Shopping Bag & Eye */}
                        <div className="absolute bottom-0 left-0 w-full flex justify-between bg-black bg-opacity-70 px-6 py-3 text-white 
                           md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                            <button className="flex-1 flex justify-center items-center gap-1 hover:text-green-300">
                                <FiShoppingBag size={18} />
                            </button>
                            <button className="flex-1 flex justify-center items-center gap-1 hover:text-green-300">
                                <LuEye size={18} />
                            </button>
                        </div>
                    </div>
                    {/* Rating */}
                    <div className="flex justify-center text-yellow-400">
                        {Array.from({ length: product.rating }).map((_, i) => (
                            <span key={i}>★</span>
                        ))}
                    </div>
                    <p className="font-medium">{product.title}</p>
                    <div className="text-sm">
                        {product.originalPrice && product.isOnSale ? (
                            <span className="line-through text-gray-400 mr-2">Rs. {product.originalPrice}</span>
                        ) : null}
                        <span className="text-black font-semibold">Rs. {product.price}</span>
                    </div>
                    <div className="flex justify-center space-x-2">
                        {product.colors.map((color, idx) => (
                            <span
                                key={idx}
                                className="w-4 h-4 rounded-full border"
                                style={{ backgroundColor: color }}
                            ></span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductCard;
