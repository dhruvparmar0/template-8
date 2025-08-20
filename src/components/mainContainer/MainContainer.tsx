'use client'
import React, { useEffect, useState } from 'react';
import Carousel from '../common/carousel/Carousel';
import { BsBoxSeam, BsPatchCheck, BsChatLeftText } from 'react-icons/bs';
import { BiWallet } from 'react-icons/bi';
import { FiHome, FiSearch, FiShoppingBag, FiUser } from 'react-icons/fi';
import { LuLayoutGrid } from 'react-icons/lu';
import Image from 'next/image';
import ProductCard from '../common/productCard/productCard';
import BlogFashion from '../common/blogFashion/blogFashion';
import InstagramSlider from '../common/carousel/instagramSlider';
import { MdOutlineEmail } from 'react-icons/md';

const MainContainer = () => {
  const carouselImages = [
    {
      src: '/images/slider/demo-home-fashion-slider-01.jpg',
      alt: 'Summer overcaoat',
      sellText: 'This month from $29',
    },
    {
      src: '/images/slider/demo-home-fashion-slider-02.jpg',
      alt: 'Cardigan crogues',
      sellText: 'This month from $29',
    },
    {
      src: '/images/slider/demo-home-fashion-slider-03.jpg',
      alt: 'Cardigan summer',
      sellText: 'This month from $29',
    }
  ];

  const services = [
    {
      icon: <BsBoxSeam className="w-10 h-10" />,
      title: "Free shipping",
      description: "Standard shipping"
    },
    {
      icon: <BsPatchCheck className="w-10 h-10" />,
      title: "Special discounts",
      description: "Guaranteed saving"
    },
    {
      icon: <BiWallet className="w-10 h-10" />,
      title: "Buyers protection",
      description: "Secure payment"
    },
    {
      icon: <BsChatLeftText className="w-10 h-10" />,
      title: "Customer service",
      description: "Give us feedback"
    }
  ];

  // State for countdown timer
  const [timeLeft, setTimeLeft] = useState({
    days: 322,
    hours: 13,
    minutes: 15,
    seconds: 43
  });

  // Update countdown timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { days, hours, minutes, seconds } = prevTime;

        if (seconds > 0) {
          seconds -= 1;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes -= 1;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours -= 1;
            } else {
              hours = 23;
              if (days > 0) {
                days -= 1;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full pb-24 md:pb-0">
      {/* Carousel section */}
      <div>
        <Carousel images={carouselImages} />
      </div>

      {/* Services Section */}
 <div className="container mx-auto px-4 py-5 md:px-24 md:py-10">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 gap-x-2 justify-center">
    {services.map((service, index) => (
      <div
        key={index}
        className="flex flex-col items-center sm:items-start sm:flex-row gap-2 text-center sm:text-left"
      >
        <div className="text-gray-800 text-2xl sm:text-3xl md:text-4xl">
          {service.icon}
        </div>
        <div>
          <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-gray-900">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-gray-500">
            {service.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* Promo Section */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 lg:grid-rows-6 gap-4">

          {/* Top Left - Summer Collection */}
          <div className="lg:col-span-2 md:col-span-4 lg:row-span-3 relative overflow-hidden">
            <div className='reliative overflow-hidden'>
              <Image
                src="/images/demo-home-fashion-01.jpg"
                alt="Summer collection"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Text on image — aligned right and centered vertically */}
            <div className="absolute right-5 md:right-10 xl:right-20 2xl:right-20 top-8 md:top-12 xl:top:14 2xl:top-26 text-start text-black space-y-2 md:space-y-3 font-jost">
              <p className="hidden md:block text-sm tracking-widest uppercase font-medium">Latest Design</p>
              <h2 className="text-sm md:text-5xl lg:text-3xl font-bold leading-tight">
                Summer<br /><span className='font-medium'>collection</span>
              </h2>
              <button className="mt-3 px-6 py-3 border border-gray-400 text-sm rounded hover:bg-black hover:text-white transition">
                Shop now
              </button>
            </div>
          </div>

          {/* Right Side - Women Collection */}
          <div className="lg:col-span-2 md:col-span-4 lg:row-span-6 lg:col-start-3 lg:row-start-1 relative overflow-hidden">
            <Image
              src="/images/demo-home-fashion-02.jpg"
              alt="Women Collection"
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
            <div className="absolute right-5 md:right-19 lg:right-20 top-1/2 -translate-y-1/2 text-start text-black space-y-2">
              <p className="text-sm tracking-widest uppercase font-medium">Up to 20% Off</p>
              <h2 className="text-sm md:text-5xl lg:text-3xl xl:5xl 2xl:6xl font-bold leading-tight">
                Women<br /><span className='font-medium'>collection</span>
              </h2>
              <button className="mt-3 px-6 py-3 border border-gray-400 text-sm rounded hover:bg-black hover:text-white transition">
                Shop now
              </button>
            </div>
          </div>

          <div className='lg:col-span-2 md:col-span-4 lg:row-span-3 grid md:grid-cols-2 gap-4'>
            {/* Bottom Left - Men’s Hoodies */}
            <div className="relative overflow-hidden">
              <Image
                src="/images/demo-home-fashion-03.jpg"
                alt="Men’s Hoodies"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
              <div className="absolute left-13 md:left-7 top-32 md:top-8 text-black space-y-2">
                <p className="text-sm tracking-widest uppercase font-medium">Hot Season</p>
                <h2 className="text-sm md:text-5xl lg:text-3xl  font-bold leading-tight">
                  Men’s<br /><span className="font-medium">hoodies</span>
                </h2>
                <button className="mt-3 px-6 py-3 border border-gray-400 text-sm rounded hover:bg-black hover:text-white transition">
                  Shop now
                </button>
              </div>
            </div>

            {/* Bottom Center - Sale (Yellow Block) */}
            <div className="relative overflow-hidden">
              <Image
                src="/images/demo-home-fashion-04.jpg"
                alt="Sale"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Featured Product */}
      <div className='container mx-auto px-4 py-10 font-jost'>
        <div className='text-center space-y-2 mb-10'>
          <h3 className='text-3xl sm:text-4xl font-bold'>Featured products</h3>
          <p className='tracking-widest'>Follow the popular trends</p>
        </div>

        {/* Product Card Component */}
        <div>
          <ProductCard />
        </div>
      </div>

      {/* Winter collection section */}
      <div className="container mx-auto px-4 py-6">
        {/* Desktop View - Circular design with side text */}
        <div className="hidden lg:flex relative">
          <div className="w-full overflow-hidden">
            {/* Rotated Circular Text Logo - Positioned absolutely above main content */}
            <div className="hidden xl:block absolute -top-16 -left-5 xl:left-10 z-20 w-36 h-36">
              <div className="animate-spin duration-500 w-full h-full">
                <Image
                  src="/images/demo-home-fashion-06-a.jpg"
                  alt="Rotating Circular Text"
                  width={144}
                  height={144}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-8 items-center relative z-10">
              {/* Left Image Side */}
              <div className="col-span-6 relative">
                <div className='inset-0 flex items-center justify-center'>
                  <Image
                    src="/images/demo-home-fashion-05.jpg"
                    alt="Winter Collection"
                    width={300}
                    height={150}
                    className="w-full h-[400px] object-scale-down"
                  />
                </div>
                <div className="absolute lg:-right-34 xl:-right-20 top-1/2 px-2 py-2">
                  <span className="text-xs font-medium tracking-widest uppercase rotate-270 block origin-center">
                    DESIGNER WINTER COLLECTION
                  </span>
                </div>
              </div>

              {/* Border between sections */}
              <div className="hidden lg:block absolute top-0 bottom-0 lg:left-[53%] xl:left-[50%] w-px bg-gray-200"></div>

              {/* Right Content Side */}
              <div className="col-span-6 pl-10">
                <div className="space-y-6">
                  <h2 className="text-5xl font-bold leading-tight font-jost">
                    New arrival
                    <br />
                    winter collection
                  </h2>
                  <p className="text-gray-600 w-3/5 font-jost">
                    Lorem ipsum is simply dummy text of the printing typesetting industry. Lorem ipsum has been standard dummy text. Lorem ipsum has been standard.
                  </p>
                  <button className="mt-4 px-8 py-4 bg-black/85 text-white hover:text-black border-2 rounded-sm hover:bg-white transition">
                    Shop the collection
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet View - Stacked design */}
        <div className="lg:hidden">
          <div className="flex flex-col">
            {/* Image section */}
            <div className="w-full">
              <Image
                src="/images/demo-home-fashion-05.jpg"
                alt="Winter Collection"
                width={600}
                height={600}
                className="w-full h-auto object-cover"
              />
              <div className="text-center py-2 bg-white">
                <p className="text-xs font-medium tracking-widest uppercase font-jost">
                  DESIGNER WINTER COLLECTION
                </p>
              </div>
            </div>

            {/* Content section */}
            <div className="py-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4 font-jost">
                New arrival
                <br />
                winter collection
              </h2>
              <p className="text-gray-600 mx-auto max-w-md px-4 font-jost">
                Lorem ipsum is simply dummy text of the printing typesetting industry. Lorem ipsum has been standard dummy text. Lorem ipsum has been standard.
              </p>
              <button className="mt-6 px-6 py-3 bg-black text-white rounded-sm hover:bg-gray-800 transition font-jost">
                Shop the collection
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Client information section */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">

          <div className="p-2 md:p-2 flex justify-center items-center group cursor-pointer">
            <Image
              src="/images/clients-01.jpg"
              alt="hatson_handmade"
              width={200}
              height={80}
              className="w-full h-14 md:h-16 object-contain transition-all duration-400 ease-[cubic-bezier(.2,0,.3,1)] transform group-hover:-translate-y-1"
            />
          </div>
          <div className="p-2 md:p-2 flex justify-center items-center group cursor-pointer">
            <Image
              src="/images/clients-02.jpg"
              alt="NOMAD_CREATIVE_AGENCY"
              width={200}
              height={80}
              className="w-full h-14 md:h-16 object-contain transition-all duration-400 ease-[cubic-bezier(.2,0,.3,1)] transform group-hover:-translate-y-1"
            />
          </div>
          <div className="p-2 md:p-2 flex justify-center items-center group cursor-pointer">
            <Image
              src="/images/clients-03.jpg"
              alt="WHITE_I.N.K"
              width={200}
              height={80}
              className="w-full h-14 md:h-16 object-contain transition-all duration-400 ease-[cubic-bezier(.2,0,.3,1)] transform group-hover:-translate-y-1"
            />
          </div>
          <div className="p-2 md:p-2 flex justify-center items-center group cursor-pointer">
            <Image
              src="/images/clients-04.jpg"
              alt="NOMAD_STUDIO_LONDON"
              width={200}
              height={80}
              className="w-full h-14 md:h-16 object-contain transition-all duration-400 ease-[cubic-bezier(.2,0,.3,1)] transform group-hover:-translate-y-1"
            />
          </div>
        </div>
      </div>

      {/* Deal of the day countdown section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-10 md:py-16 lg:py-28">
          {/* Background images */}
          <div className="absolute inset-0 md:opacity-100 opacity-30">
            <div className="hidden md:block absolute left-0 top-0 h-full w-full">
              <Image
                src="/images/demo-home-fashion-07.jpg"
                alt="Deal of the day"
                width={500}
                height={500}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Mobile background image - visible on mobile, hidden on md+ */}
            <div className="md:hidden absolute inset-0">
              <Image
                src="/images/demo-home-fashion-07.jpg"
                alt="Deal of the day"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Deal of the day section */}
          <div className="relative text-center text-shadow-transparent py-4 md:py-5 font-jost">
            <p className="text-yellow-400 font-medium uppercase tracking-wide text-sm md:text-base md:tracking-wider mb-2 md:mb-3">GET 30% OFF ON YOUR ORDER</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 text-white">Deal of the day!</h2>

            {/* Timer */}
            <div className="flex justify-center space-x-4 md:space-x-6 mb-6 md:mb-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-white">{timeLeft.days}</div>
                <div className="text-xs uppercase tracking-wider mt-1 text-white">DAYS</div>
              </div>
              <div className="text-2xl md:text-4xl font-thin text-gray-400">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-white">{timeLeft.hours}</div>
                <div className="text-xs uppercase tracking-wider mt-1 text-white">HOURS</div>
              </div>
              <div className="text-2xl md:text-4xl font-thin text-gray-400">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-white">
                  {timeLeft.minutes}
                </div>
                <div className="text-xs uppercase tracking-wider mt-1 text-white">MINUTES</div>
              </div>
              <div className="text-2xl md:text-4xl font-thin text-gray-400">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-white">{timeLeft.seconds}</div>
                <div className="text-xs uppercase tracking-wider mt-1 text-white">SECONDS</div>
              </div>
            </div>

            <button className="bg-white text-black border border-white px-6 py-2 md:px-8 md:py-4 rounded-sm text-sm md:text-base font-medium hover:bg-transparent hover:text-white transition duration-300">
              Shop collection
            </button>
          </div>
        </div>
      </div>

      {/* Blog Section */}
      <div className='container mx-auto px-4 py-10'>
        <BlogFashion />
      </div>

      {/* Subscribe and Instagram Section */}
      <div className="py-5 font-jost">
        <div className="px-4">
          {/* Subscribe Section */}
          <div className="max-w-xl mx-auto text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Subscribe to get 30% discount!</h3>
            <div className="flex border-b border-gray-300 pb-1">
              <input
                type="email"
                placeholder="Enter your email..."
                className="w-full bg-transparent px-1 py-2 outline-none"
              />
              <button className="whitespace-nowrap flex items-center px-3">
                <MdOutlineEmail className="w-4 h-4 mr-1" />
                <span className="mr-2">Subscribe</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Instagram Slider */}
      <div>
        <InstagramSlider />
      </div>

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <div className="container mx-auto px-4 py-10 font-jost">
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 md:hidden z-40 overflow-hidden">
          <div className="flex justify-around items-center h-16 overflow-x-auto">
            <button className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-black border-r border-gray-300 min-w-[60px]">
              <FiHome className="w-5 h-5" />
              <span className="text-xs mt-1">Home</span>
            </button>
            <button className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-black border-r border-gray-300 min-w-[60px]">
              <FiSearch className="w-5 h-5" />
              <span className="text-xs mt-1">Search</span>
            </button>
            <button className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-black border-r border-gray-300 min-w-[60px]">
              <LuLayoutGrid className="w-5 h-5" />
              <span className="text-xs mt-1">Shop</span>
            </button>
            <button className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-black border-r border-gray-300 min-w-[60px]">
              <FiUser className="w-5 h-5" />
              <span className="text-xs mt-1">Account</span>
            </button>
            <button className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-black min-w-[60px]">
              <FiShoppingBag className="w-5 h-5" />
              <span className="text-xs mt-1">Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer; 