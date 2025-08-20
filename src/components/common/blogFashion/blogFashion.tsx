import React from 'react'
import siteSettings from "../../../settings/site_setting_offline.json";
import Image from 'next/image';

function BlogFashion() {
    return (
        <div className='font-jost'>
            {/* Blog Section Title */}
            <div className='text-center space-y-2 mb-10'>
                <h3 className='text-4xl sm:text-5xl font-bold'>Blog of fashion</h3>
                <p className='tracking-widest'>The freshest and most exciting blogs</p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-22'>
                {siteSettings?.blogPosts?.map(post => (
                    <div key={post.id} className="group cursor-pointer">
                        <div className="relative overflow-hidden pb-[120%]">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Text Overlay - Positioned at bottom with gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-6">
                                <div className="text-black bg-[#ffffff]">
                                    <div className='px-5 py-5'>
                                        <p className="uppercase text-sm mb-2 tracking-wider text-center">{post.category}</p>
                                        <h3 className="font-medium text-xl mb-3 leading-snug text-center">{post.title}</h3>
                                    </div>
                                    <div className="flex justify-center align-middle text-xs text-white bg-black uppercase tracking-wider p-3.5">
                                        <span>{post.date}</span>
                                        <span className="mx-2">|</span>
                                        <span>BY {post.author}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default BlogFashion