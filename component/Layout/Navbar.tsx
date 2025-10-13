'use client'
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';
import home from '../../public/home.png';
import logo from '../../public/Alfabic.png';
import EN from '../../public/EN.png';
import Button from '../Common-Commponent/Button';
import type { StaticImageData } from 'next/image';
import type { ComponentType } from 'react';

interface MenuItem {
    label: string;
    icon: ComponentType<Record<string, unknown>> | StaticImageData | null;
    iconPosition: 'before' | 'after' | null;
    iconProps?: Record<string, unknown>;
    isImage?: boolean;
}

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const menuItems: MenuItem[] = [
        {
            label: 'Home',
            icon: null,
            iconPosition: null,
        },
        {
            label: 'Courses',
            icon: ChevronDown,
            iconPosition: 'after',
            iconProps: { className: 'ml-1', size: 20 },
        },
        {
            label: 'Contact us',
            icon: null,
            iconPosition: null,
        },
        {
            label: 'Home',
            icon: home,
            iconPosition: 'before',
            iconProps: { width: 20, height: 20, alt: 'Home Icon' },
            isImage: true,
        },
    ];

    const renderIcon = (item: MenuItem): React.ReactNode => {
        if (!item.icon) return null;
        if (item.isImage) {
            return <Image src={item.icon as StaticImageData} {...item.iconProps} alt='image'/>;
        }
        const IconComponent = item.icon as ComponentType<Record<string, unknown>>;
        return <IconComponent {...(item.iconProps as Record<string, unknown>)} />;
    };

    const renderMenuItem = (item: MenuItem, index: number, isDesktop: boolean = false): React.ReactElement => (
        <li
            key={index}
            className={`
                text-[#404040] hover:font-bold transition-all duration-200
                ${isDesktop ? '' : 'py-2 border-b border-gray-100 last:border-b-0 md:border-b-0 md:flex-1 md:text-center'}
                ${item.iconPosition === 'before' ? 'flex items-center gap-2' + (isDesktop ? '' : ' justify-center') : ''}
                ${item.iconPosition === 'after' ? 'flex items-center justify-start' : ''}
            `}
        >
            {item.iconPosition === 'before' && renderIcon(item)}
            {item.label}
            {item.iconPosition === 'after' && renderIcon(item)}
        </li>
    );

    return (
        <div className='bg-white shadow-md relative'>
            <div className="flex items-center justify-between px-4 py-3 max-w-[1440px] mx-auto">
                <div className="flex items-center">
                    <h1 className=' text-3xl font-poppins lg:text-4xl  text-[#29B57E] font-bold uppercase'>Alfabic</h1>
                </div>

                <div className="hidden lg:block">
                    <ul className='flex gap-10 font-semibold text-lg'>
                        {menuItems.map((item, index) => renderMenuItem(item, index, true))}
                    </ul>
                </div>

                <div className="flex items-center gap-2">
                    <button className="flex items-center px-3 py-1.5 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow text-sm lg:flex hidden">
                        <Image src={EN} width={16} height={12} alt='EN' className="mr-1.5" />
                        <span>EN</span>
                    </button>
                    <Button  />
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-1 transition-transform duration-300 hover:scale-110"
                    >
                        {isOpen ? (
                            <X size={24} className="text-gray-600" />
                        ) : (
                            <Menu size={24} className="text-gray-600" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile/Tablet Menu */}
            <div
                className={`lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg overflow-hidden transition-all duration-300 ease-in-out z-50 ${
                    isOpen 
                        ? 'opacity-100 translate-y-0 max-h-96' 
                        : 'opacity-0 -translate-y-2 max-h-0'
                }`}
            >
                <div className="px-4 py-4">
                    <ul className="flex flex-col md:flex-row md:gap-6 text-base font-semibold md:text-lg">
                        {menuItems.map((item, index) => renderMenuItem(item, index, false))}
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col md:flex-row md:gap-3 justify-between items-center">
                        <button
                            type="button"
                            className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow text-sm w-full md:w-auto mb-2 md:mb-0"
                        >
                            <Image src={EN} width={16} height={12} alt='EN' className="mr-2" />
                            <span>EN</span>
                        </button>
                        <Button />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;