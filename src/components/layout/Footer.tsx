'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HiChevronDown } from 'react-icons/hi';

const Footer = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    if (openSection === section) {
      setOpenSection(null);
    } else {
      setOpenSection(section);
    }
  };

  return (
    <footer className="bg-white pt-8 pb-4">
      <div className="container mx-auto px-4">
        {/* Mobile View */}
        <div className="md:hidden">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Image
                src="/images/logo-black.png"
                alt="Hongo"
                width={120}
                height={40}
                priority
              />
            </div>
            <p className="text-gray-500 text-sm mb-4">
              Lorem ipsum is simply dummy text of the printing and typesetting.
            </p>
            <div className="space-y-1">
              <p className="text-gray-700">
                <span className="font-medium">P:</span> +61 3 8376 6284
              </p>
              <p className="text-gray-700">
                <span className="font-medium">E:</span> info@domain.com
              </p>
            </div>
          </div>

          {/* Mobile Accordion Sections */}
          <div className="space-y-1">
            {/* Categories Section */}
            <div>
              <button
                onClick={() => toggleSection('categories')}
                className="w-full py-2 flex justify-between items-center"
              >
                <span className="text-lg font-medium">Categories</span>
                <HiChevronDown
                  className={`w-5 h-5 transition-transform ${openSection === 'categories' ? 'transform rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'categories' && (
                <div className="pb-4 space-y-3">
                  <Link href="/women" className="block text-gray-600">Women</Link>
                  <Link href="/men" className="block text-gray-600">Men</Link>
                  <Link href="/accessories" className="block text-gray-600">Accessories</Link>
                  <Link href="/new-arrivals" className="block text-gray-600">New arrivals</Link>
                  <Link href="/modern" className="block text-gray-600">Modern</Link>
                </div>
              )}
            </div>

            {/* Resources Section */}
            <div className="border-t">
              <button
                onClick={() => toggleSection('resources')}
                className="w-full py-2 flex justify-between items-center"
              >
                <span className="text-lg font-medium">Resources</span>
                <HiChevronDown
                  className={`w-5 h-5 transition-transform ${openSection === 'resources' ? 'transform rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'resources' && (
                <div className="pb-4 space-y-3">
                  <Link href="/my-account" className="block text-gray-600">My account</Link>
                  <Link href="/register" className="block text-gray-600">Register</Link>
                  <Link href="/wishlist" className="block text-gray-600">Wishlist</Link>
                  <Link href="/shipping-info" className="block text-gray-600">Shipping info</Link>
                  <Link href="/privacy-policy" className="block text-gray-600">Privacy policy</Link>
                </div>
              )}
            </div>

            {/* Information Section */}
            <div className="border-t">
              <button
                onClick={() => toggleSection('information')}
                className="w-full py-2 flex justify-between items-center"
              >
                <span className="text-lg font-medium">Information</span>
                <HiChevronDown
                  className={`w-5 h-5 transition-transform ${openSection === 'information' ? 'transform rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'information' && (
                <div className="pb-4 space-y-3">
                  <Link href="/about-us" className="block text-gray-600">About us</Link>
                  <Link href="/our-services" className="block text-gray-600">Our services</Link>
                  <Link href="/latest-news" className="block text-gray-600">Latest news</Link>
                  <Link href="/best-sellers" className="block text-gray-600">Best sellers</Link>
                  <Link href="/contact-us" className="block text-gray-600">Contact us</Link>
                </div>
              )}
            </div>

            {/* Services Section */}
            <div className="border-t">
              <button
                onClick={() => toggleSection('services')}
                className="w-full py-2 flex justify-between items-center"
              >
                <span className="text-lg font-medium">Services</span>
                <HiChevronDown
                  className={`w-5 h-5 transition-transform ${openSection === 'services' ? 'transform rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'services' && (
                <div className="pb-4 space-y-3">
                  <Link href="/order-history" className="block text-gray-600">Order history</Link>
                  <Link href="/customer-support" className="block text-gray-600">Customer support</Link>
                  <Link href="/terms-conditions" className="block text-gray-600">Terms & conditions</Link>
                  <Link href="/returns-exchanges" className="block text-gray-600">Returns & exchanges</Link>
                  <Link href="/shipping-delivery" className="block text-gray-600">Shipping & delivery</Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tablet View */}
        <div className="hidden md:block lg:hidden">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Image
                src="/images/logo-black.png"
                alt="Hongo"
                width={120}
                height={40}
                priority
              />
            </div>
            <p className="text-gray-500 mb-4">
              Lorem ipsum is simply dummy text of the printing and typesetting.
            </p>
            <div className="space-y-1">
              <p className="text-gray-600">
                <span className="font-medium">P:</span> +61 3 8376 6284
              </p>
              <p className="text-gray-600">
                <span className="font-medium">E:</span> info@domain.com
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8">
            {/* Categories and Resources Column */}
            <div className="space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-lg font-medium mb-4">Categories</h3>
                <div className="space-y-3">
                  <Link href="/women" className="block text-gray-500">Women</Link>
                  <Link href="/men" className="block text-gray-500">Men</Link>
                  <Link href="/accessories" className="block text-gray-500">Accessories</Link>
                  <Link href="/new-arrivals" className="block text-gray-500">New arrivals</Link>
                  <Link href="/modern" className="block text-gray-500">Modern</Link>
                </div>
              </div>

              {/* Resources */}
              <div>
                <h3 className="text-lg font-medium mb-4">Resources</h3>
                <div className="space-y-3">
                  <Link href="/my-account" className="block text-gray-500">My account</Link>
                  <Link href="/register" className="block text-gray-500">Register</Link>
                  <Link href="/wishlist" className="block text-gray-500">Wishlist</Link>
                  <Link href="/shipping-info" className="block text-gray-500">Shipping info</Link>
                  <Link href="/privacy-policy" className="block text-gray-500">Privacy policy</Link>
                </div>
              </div>
            </div>

            {/* Information and Services Column */}
            <div className="space-y-8">
              {/* Information */}
              <div>
                <h3 className="text-lg font-medium mb-4">Information</h3>
                <div className="space-y-3">
                  <Link href="/about-us" className="block text-gray-500">About us</Link>
                  <Link href="/our-services" className="block text-gray-500">Our services</Link>
                  <Link href="/latest-news" className="block text-gray-500">Latest news</Link>
                  <Link href="/best-sellers" className="block text-gray-500">Best sellers</Link>
                  <Link href="/contact-us" className="block text-gray-500">Contact us</Link>
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="text-lg font-medium mb-4">Services</h3>
                <div className="space-y-3">
                  <Link href="/order-history" className="block text-gray-500">Order history</Link>
                  <Link href="/customer-support" className="block text-gray-500">Customer support</Link>
                  <Link href="/terms-conditions" className="block text-gray-500">Terms & conditions</Link>
                  <Link href="/returns-exchanges" className="block text-gray-500">Returns & exchanges</Link>
                  <Link href="/shipping-delivery" className="block text-gray-500">Shipping & delivery</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-5 gap-2 mb-12 px-16">
            {/* Logo and Info Section */}
            <div className="col-span-1">
              <div className="mb-4">
                <Image
                  src="/images/logo-black.png"
                  alt="Hongo"
                  width={120}
                  height={40}
                  priority
                />
              </div>
              <p className="text-gray-500 text-sm mb-4">
                Lorem ipsum is simply dummy text of the printing and typesetting.
              </p>
              <div className="space-y-1">
                <p className="text-gray-700">
                  <span className="font-medium">P:</span> +61 3 8376 6284
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">E:</span> info@domain.com
                </p>
              </div>
            </div>

            {/* Categories Links */}
            <div className="col-span-1">
              <h3 className="text-lg font-medium mb-4">Categories</h3>
              <div className="space-y-3">
                <Link href="/women" className="block text-gray-600 hover:text-gray-900">Women</Link>
                <Link href="/men" className="block text-gray-600 hover:text-gray-900">Men</Link>
                <Link href="/accessories" className="block text-gray-600 hover:text-gray-900">Accessories</Link>
                <Link href="/new-arrivals" className="block text-gray-600 hover:text-gray-900">New arrivals</Link>
                <Link href="/modern" className="block text-gray-600 hover:text-gray-900">Modern</Link>
              </div>
            </div>

            {/* Resources Links */}
            <div className="col-span-1">
              <h3 className="text-lg font-medium mb-4">Resources</h3>
              <div className="space-y-3">
                <Link href="/my-account" className="block text-gray-600 hover:text-gray-900">My account</Link>
                <Link href="/register" className="block text-gray-600 hover:text-gray-900">Register</Link>
                <Link href="/wishlist" className="block text-gray-600 hover:text-gray-900">Wishlist</Link>
                <Link href="/shipping-info" className="block text-gray-600 hover:text-gray-900">Shipping info</Link>
                <Link href="/privacy-policy" className="block text-gray-600 hover:text-gray-900">Privacy policy</Link>
              </div>
            </div>

            {/* Information Links */}
            <div className="col-span-1">
              <h3 className="text-lg font-medium mb-4">Information</h3>
              <div className="space-y-3">
                <Link href="/about-us" className="block text-gray-600 hover:text-gray-900">About us</Link>
                <Link href="/our-services" className="block text-gray-600 hover:text-gray-900">Our services</Link>
                <Link href="/latest-news" className="block text-gray-600 hover:text-gray-900">Latest news</Link>
                <Link href="/best-sellers" className="block text-gray-600 hover:text-gray-900">Best sellers</Link>
                <Link href="/contact-us" className="block text-gray-600 hover:text-gray-900">Contact us</Link>
              </div>
            </div>

            {/* Services Links */}
            <div className="col-span-1">
              <h3 className="text-lg font-medium mb-4">Services</h3>
              <div className="space-y-3">
                <Link href="/order-history" className="block text-gray-600 hover:text-gray-900">Order history</Link>
                <Link href="/customer-support" className="block text-gray-600 hover:text-gray-900">Customer support</Link>
                <Link href="/terms-conditions" className="block text-gray-600 hover:text-gray-900">Terms & conditions</Link>
                <Link href="/returns-exchanges" className="block text-gray-600 hover:text-gray-900">Returns & exchanges</Link>
                <Link href="/shipping-delivery" className="block text-gray-600 hover:text-gray-900">Shipping & delivery</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section - All Views */}
      <div className="text-center mt-8 pt-4 border-t">
        <div className="container mx-auto px-4` flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 lg:p-2 md:px-12 lg:px-16 pb-16 md:pb-2">
          <p className="text-sm text-gray-500">
            © 2025 Hongo is proudly powered by{' '}
            <Link href="/" className="text-black underline">
              ThemeZaa
            </Link>
          </p>
          <div className="flex justify-center w-full md:w-auto px-4 md:px-0">
            <Image
              src="/images/demo-fashion-footer-payment-icon.png"
              alt="Payment Methods"
              width={200}
              height={20}
              priority
              className="mb-4 md:mb-0"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 