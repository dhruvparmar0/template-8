'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi'
import { MdOutlineEmail } from 'react-icons/md'
import { HiOutlineLocationMarker, HiChevronRight } from 'react-icons/hi'
import { IoMdClose } from 'react-icons/io'
import { CgMenuLeft } from 'react-icons/cg'
import { SlCallOut } from 'react-icons/sl'
import menuData from '../../settings/site_setting_offline.json'

// Define proper types for menu data
interface MenuItem {
  label: string;
  url?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface MenuCategory {
  label: string;
  url?: string;
  subcategories?: MenuSection[];
}

interface MenuData {
  mainMenu?: MenuCategory[];
}

// Type assertion for imported JSON data
const typedMenuData = menuData as MenuData;

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const wasMobileMenuOpen = useRef(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [hideHeader, setHideHeader] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveMobileSubmenu(null);
  }

  const toggleMobileSubmenu = (menuLabel: string) => {
    setActiveMobileSubmenu(activeMobileSubmenu === menuLabel ? null : menuLabel);
  }

  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setIsMegaMenuOpen(true);
  }

  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 200) // Small delay to prevent flickering when moving to submenu
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 1024
      if (!isMobile) {
        if (isMobileMenuOpen) {
          wasMobileMenuOpen.current = true
          setIsMobileMenuOpen(false);
          setActiveMobileSubmenu(null);
        }
      } else {
        if (wasMobileMenuOpen.current) {
          setIsMobileMenuOpen(true);
          wasMobileMenuOpen.current = false
        }
      }
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (megaMenuTimeoutRef.current) {
        clearTimeout(megaMenuTimeoutRef.current);
      }
    }
  }, [isMobileMenuOpen])

  return (
    <header className={`${hideHeader ? 'md:-top-[5px] lg:-top-[44.4px]' : 'top-0'} fixed w-full z-50 transition-all duration-500 ease-in-out`}>
      <div className={`container mx-auto left-0 right-0 z-[99] transition-all duration-300 bg-white`}>
        {/* Top Bar */}
        <div className="">
          <div className="mx-auto px-4 py-2">
            {/* Desktop View */}
            <div className="hidden lg:flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <MdOutlineEmail className="w-5 h-5 mr-1" />
                  <Link href="/support" className="text-sm">Support</Link>
                </div>
                <div className="flex items-center">
                  <HiOutlineLocationMarker className="w-5 h-5 mr-1" />
                  <Link href="/store-location" className="text-sm">Store location</Link>
                </div>
              </div>
              <div className="text-center flex-1">
                <p className="text-sm">
                  Hongo is one of the largest fashion brand.{' '}
                  <Link href="/products" className="underline">Show all products</Link>
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <select className="text-sm bg-transparent">
                  <option value="en">English</option>
                </select>
                <select className="text-sm bg-transparent">
                  <option value="inr">INR</option>
                </select>
              </div>
            </div>

            {/* Mobile View */}
            <div className="flex lg:hidden justify-between items-center">
              <div className="flex items-center space-x-1">
                <button onClick={toggleMobileMenu} className="p-2">
                  <CgMenuLeft className="w-6 h-6" />
                </button>
                <button className="p-2">
                  <FiSearch className="w-5 h-5" />
                </button>
              </div>

              <Link href="/" className="flex items-center">
                <Image
                  src="/images/logo-black.png"
                  alt="Hongo"
                  width={100}
                  height={32}
                  priority
                />
              </Link>

              <div className="flex items-center">
                <Link href="/account" className="p-2">
                  <FiUser className="w-5 h-5" />
                </Link>
                <Link href="/wishlist" className="p-2">
                  <FiHeart className="w-5 h-5" />
                </Link>
                <Link href="/cart" className="p-2">
                  <FiShoppingBag className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="mx-auto px-4 lg:py-2">
          {/* Desktop View */}
          <div className="hidden lg:flex justify-between lg:gap-40 xl:gap-0 items-center font-jost">
            <nav className="flex space-x-6">
              {typedMenuData.mainMenu?.map((menu, menuIndex) => (
                <div
                  key={menuIndex}
                  className="group font-jost"
                  onMouseEnter={() => menu.label === 'ENGAGEMENT RINGS' ? handleMegaMenuEnter() : null}
                  onMouseLeave={() => menu.label === 'ENGAGEMENT RINGS' ? handleMegaMenuLeave() : null}
                >
                  <div className='relative'>
                    <span className="text-base font-medium cursor-pointer">
                      {menu.label}
                    </span>
                    <span className="absolute left-0 bottom-0 rounded-xs w-full h-[3px] bg-black/80 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200"></span>
                  </div>

                  {/* Mega Menu only for Engagement Ring */}
                  {menu.label === 'ENGAGEMENT RINGS' && menu.subcategories && (
                    <div
                      className={`absolute left-0 top-26 mt-0 w-screen bg-white shadow-xl p-6 z-50 gap-8 transition-all duration-300 ease-in-out ${isMegaMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                      onMouseEnter={handleMegaMenuEnter}
                      onMouseLeave={handleMegaMenuLeave}
                    >
                      <div className="grid grid-cols-4 gap-4">
                        {menu.subcategories.map((section: MenuSection, subIndex: number) => (
                          <div key={subIndex} className="min-w-[160px]">
                            <h4 className="text-base font-semibold text-gray-900 mb-3 uppercase">{section.title}</h4>
                            <ul className="space-y-2">
                              {section.items.map((item: MenuItem, idx: number) => (
                                <li key={idx}>
                                  <div className="text-sm text-gray-600 hover:text-black block transition-all duration-200 cursor-pointer">
                                    {item.label}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <Link href="/" className="flex items-center">
              <div style={{ width: '120px', height: '40px', position: 'relative' }}>
                <Image
                  src="/images/logo-black.png"
                  alt="Hongo"
                  fill
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>

            <div className="flex items-center space-x-6">
              <button className="flex items-center">
                <FiSearch className="w-5 h-5" />
                <span className="hidden xl:block ml-1">Search</span>
              </button>
              <Link href="/account" className="flex items-center">
                <FiUser className="w-5 h-5" />
                <span className="hidden ml-1 xl:block">Account</span>
              </Link>
              <Link href="/wishlist" className="flex items-center">
                <FiHeart className="w-5 h-5" />
                <span className="hidden ml-1 xl:block">Wishlist</span>
              </Link>
              <Link href="/cart" className="flex items-center">
                <FiShoppingBag className="w-5 h-5" />
                <span className="hidden ml-1 xl:block">Cart</span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <div className={isMobileMenuOpen ? `fixed inset-0 bg-black/30 z-[100] lg:hidden  transition-transform duration-500` : ""} >
            {/* Main Mobile Menu */}
            <div className={`fixed inset-y-0 left-0 w-full max-w-[300px] bg-white flex flex-col z-[101] shadow-xl  transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? "" : "-translate-x-full"}`}
            >
              {/* Menu Header */}
              <div className="flex justify-between items-center px-6 py-1 border-b bg-black/85 text-white transition-transform duration-300">
                <h2 className="text-xl font-medium">Menu</h2>
                <button onClick={toggleMobileMenu} className="p-2">
                  <IoMdClose className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Menu Items */}
              <div className="flex-1 overflow-y-auto">
                <div className="divide-y">
                  {typedMenuData.mainMenu?.map((menu, menuIndex) => (
                    <div key={menuIndex}>
                      {menu.subcategories ? (
                        <div className="group">
                          <button
                            onClick={() => toggleMobileSubmenu(menu.label)}
                            className="flex justify-between items-center w-full px-6 py-3"
                          >
                            <span className="text-lg font-medium">{menu.label}</span>
                            <HiChevronRight className={`w-5 h-5 transition-transform duration-200 ${activeMobileSubmenu === menu.label ? 'rotate-90' : ''}`} />
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center px-6 py-3">
                          <span className="text-lg font-medium">{menu.label}</span>
                          <HiChevronRight className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Fixed Help Section */}
              <div className="px-6 py-14 bg-gray-100">
                <h3 className="text-lg font-medium mb-4">How we can help?</h3>
                <div className="space-y-3">
                  <a href="mailto:info@domain.com" className="flex items-center text-gray-600">
                    <MdOutlineEmail className="w-5 h-5 mr-2 text-gray-400" />
                    info@domain.com
                  </a>
                  <a href="tel:+123456789" className="flex items-center text-gray-600">
                    <SlCallOut className="w-5 h-5 mr-2 text-gray-400" />
                    +123 456 8989
                  </a>
                </div>
              </div>

              {/* Fixed Language and Currency */}
              <div className="px-6 py-5 border-t bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-2">Language:</span>
                    <span>English</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-2">Currency:</span>
                    <span>INR</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Engagement Ring Submenu */}
            <div className={activeMobileSubmenu ? "fixed inset-y-0 left-0 w-full max-w-[300px] bg-white z-[101]" : "hidden"}>
              <div className={`flex flex-col shadow-xl transition-transform duration-300 translate-x-0 ${activeMobileSubmenu ? "" : "-translate-x-full"}`}>
                {/* Submenu Header */}
                <div className="flex justify-between items-center px-6 py-1 border-b bg-black/85 text-white">
                  <button
                    onClick={() => setActiveMobileSubmenu(null)}
                    className="flex items-center"
                  >
                    <HiChevronRight className="w-5 h-5 rotate-180 mr-2" />
                    <h2 className="text-xl font-medium">{activeMobileSubmenu}</h2>
                  </button>
                </div>

                {/* Scrollable Submenu Items */}
                <div className="flex-1 overflow-y-auto">
                  {typedMenuData.mainMenu
                    ?.find(menu => menu.label === activeMobileSubmenu)
                    ?.subcategories?.map((section: MenuSection, sectionIndex: number) => (
                      <div key={sectionIndex} className="border-b">
                        <h3 className="px-6 py-3 font-medium uppercase bg-gray-50">
                          {section.title}
                        </h3>
                        <ul>
                          {section.items.map((item: MenuItem, itemIndex: number) => (
                            <li key={itemIndex} className="border-b last:border-b-0">
                              <div className="block py-3 px-6 text-gray-600 hover:text-black cursor-pointer transition-all duration-200">
                                {item.label}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header