'use client';

import React from 'react';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import { robotoSlab, poppins } from '@/app/fonts';

interface CardProps {
  title: string;
  description: string;
  images: string[];
  productName: string;
  price: number | string;
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const Card: React.FC<CardProps> = ({ title, description, images, productName, price }) => {
  return (
    <motion.section
      className="w-full h-auto mt-10"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={itemVariants} className="max-w-[804px] flex flex-col mx-auto">
        <h3 className={`${robotoSlab.className} text-[#224F34] text-[64px] text-center leading-none`}>
          {title}
        </h3>

        <p className={`${poppins.className} mt-5 text-[#224F34] text-xl text-center`}>
          {description}
        </p>
      </motion.div>

      <motion.div className="flex justify-evenly mt-10 mb-10" variants={containerVariants}>
        {images.map((img, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Image
              src={img}
              alt={`Card image ${index + 1}`}
              width={250}
              height={300}
              className="rounded-lg object-cover"
            />
        
        <p className={`${poppins.className} text-[#373737] text-xl font-semibold text-center mt-5`}>{productName}</p>
        <p className={`${poppins.className} text-[#454545] text-xl text-center`}>kz {price}</p>
          </motion.div>
        ))}
      </motion.div>

    </motion.section>
  );
};
