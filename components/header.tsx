'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Images } from '@/assets/images';
import { Button } from './ui/button';
import React from 'react';  

export default function Header() {
    return(
        <div className="w-300 h-16 flex justify-between items-center">
            <h2 className="text-3xl text-[#224F34] leading-10 font-(--font-inknut)">Rivo</h2>

            <ul className="w-2/8 flex justify-between items-center text-lg text-[#224F34] font-(--font-poppins)">
                <Link href={'/'}>Home</Link>
                <Link href={'/'}>Shop</Link>
                <Link href={'/'}>Feature</Link>
                <Link href={'/'}>Contact</Link>
            </ul>

            <div className='w-auto h-16 flex gap-4 items-center'>
                <Image src={Images.Shopping} alt={'shooping car'} className="cursor-pointer"/>

                <Button size={'default'}>Login</Button>
            </div>
        </div>
    )
}