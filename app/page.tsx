'use client';

import React from 'react';
import Header from '@/components/header';
import { rufina, poppins } from './fonts';
import { Card } from '@/components/cards';
import { Images } from '@/assets/images';
import * as motion from "motion/react-client"
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
    return (
      <>
        <div className="w-full h-[1020px] bg-[#C2EFD4]">
          <Header />   

          <main className="w-full h-auto flex justify-center mt-30">
            
            <div className="w-[1200px] flex justify-between">
              <div className="w-[630px] h-[641px]">
                <p className={`${rufina.className} text-[80px] text-[#224F34] leading-24`}>Discover And Find Your <br/> Own Fashion</p>
                <p className={`${poppins.className} text-[24px] text-[#247745] leading-12 mt-3`}>Explore Our Cureted Collection of Stylish <br/> Clothing And Accessories Tailored To Your <br/> Unique Taste</p>

                <button className={`${poppins.className} w-64.5 h-18.5 rounded-sm bg-[#224F34] text-white text-xl mt-12.5 shadow-2xl`}>EXPLORE NOW</button>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 0.4,
                    scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
                }}

                style={bannerDiv}
              />
             
            </div>
          </main>
        </div>

        <section className="w-full h-auto bg-white">
          <Card 
            title={'Best Selling'}
            description={'Get in on the trend with our curated selection of best selling styles'}
            images={[
              Images.Product1,
              Images.Product2,
              Images.Product1,
            ]} 
            productName={'Name of the product'} 
            price={'30.000'}          
          />

          <div className="flex justify-center mt-18">
            <Button className={`${poppins.className} w-54 h-16 text-xl text-[#224F34]`}>
              See more
              <ArrowRight className="ml-2" />
            </Button>
          </div>

        </section>
      </>
    );
}

const bannerDiv = {
  width: '570px',
  height: '717px',
  backgroundColor: '#6BC785',
  borderTopLeftRadius: '141px',
  borderTopRightRadius: '45px',
  borderBottomRightRadius: '150px',
  borderBottomLeftRadius: '62px',
}