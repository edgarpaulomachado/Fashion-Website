'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Images } from '@/assets/images';
import { Button } from './ui/button';
import { inknut, poppins } from '@/app/fonts';

export default function Header() {
    return (
        <div className="w-full h-16 flex justify-center pt-5">
            <div className="w-[1200px] flex justify-between items-center">
                <h1 className={`${inknut.className} text-2xl text-[#224F34] leading-none`}>Rivo</h1>

                <ul className={`${poppins.className} flex gap-10 text-lg text-[#224F34]`}>
                    <Link href={'/'}>Home</Link>
                    <Link href={'/'}>Shop</Link>
                    <Link href={'/'}>Feature</Link>
                    <Link href={'/'}>Contact</Link>
                </ul>

                <div className="flex items-center gap-8">
                    <Image src={Images.Shopping} alt="Shopping Cart" className="cursor-pointer"/>
                    <Button className={`${poppins.className} w-30 h-10 text-lg`}>LOGIN</Button>
                </div>
            </div>
        </div>
    )
}