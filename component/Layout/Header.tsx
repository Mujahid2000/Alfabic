import Image from 'next/image';
import React from 'react';
import headerLogo from '../../public/Hot Sale.png';
import callLogo from '../../public/Vector.png';
import mailIcon from '../../public/email.png';
import locationLogo from '../../public/Location.png';

const Header = () => {
    return (
        <div className='bg-black'>
            <div className='flex flex-col sm:flex-row justify-between items-center py-3 sm:py-5 bg-black text-white px-4 max-w-[1440px] mx-auto gap-4 sm:gap-0'>
                <div className='flex gap-2 items-center flex-1'>
                    <Image src={headerLogo} alt="Logo" width={24} height={24} className='sm:w-7 sm:h-7' />
                    <h3 className='text-sm sm:text-base font-medium'>প্রতিটি কোর্সে ২৫% ছাড়! এখনই এক্সপ্লোর করুন।</h3>
                </div>
                <div className='flex flex-wrap gap-2 sm:gap-5 justify-end flex-1'>
                    <div className='flex gap-1 sm:gap-2 items-center min-w-0'>
                        <Image src={callLogo} alt="Call" width={16} height={16} className='sm:w-4.5 sm:h-4.5 flex-shrink-0' />
                        <h3 className='text-xs sm:text-sm truncate'>+123 4556 789</h3>
                    </div>
                    <div className='flex gap-1 sm:gap-2 items-center min-w-0'>
                        <Image src={mailIcon} alt="Email" width={16} height={16} className='sm:w-4.5 sm:h-4.5 flex-shrink-0' />
                        <h3 className='text-xs sm:text-sm truncate'>alfabic@gmail.com</h3>
                    </div>
                    <div className='flex gap-1 sm:gap-2 items-center min-w-0'>
                        <Image src={locationLogo} alt="Location" width={16} height={16} className='sm:w-4.5 sm:h-4.5 flex-shrink-0' />
                        <h3 className='text-xs sm:text-sm truncate'>Dhaka, Bangladesh.</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;