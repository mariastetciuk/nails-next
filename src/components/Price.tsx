"use client";

import { price } from "@/data/navList";
import Image from "next/image";
import { motion } from "framer-motion";
import OrderService from "./OrderService";
import { useState } from "react";
import { useWidth } from "@/hook/useWidth";
import { cs } from '@/data/translations/cs'
import { uk } from '@/data/translations/uk'

const Price = ({ locale }: { locale: 'cs' | 'uk' }) => {
  const { services } = locale === 'cs' ? cs : uk
  const serviceCards =
    locale === 'cs'
      ? price.map((item) => ({
          ...item,
          title: cs.services.titles[item.id] ?? item.title,
          description: cs.services.description[item.id] ?? item.title,
        }))
      : price

  const currentWidth = useWidth()
 const [isPriceItem, setIsPriceItem] = useState(true)
  return (
    <section id="prise" >
      <div className="container overflow-x-hidden pb-[40px] pt-[50px] lg:py-[60px]">
        <motion.div
          viewport={{ once: true }}
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ ease: "easeOut", duration: 1 }}
        >
          <h2 className="relative text-center uppercase leading-[31px] font-extrabold text-red text-[84px] sm:leading-[35px] sm:text-[90px] text-opacity-70 mb-[80px] md:w-[500px] md:mx-auto md:leading-[59px] md:text-[130px] md:mb-[100px] lg:text-[200px] lg:mb-[90px] lg:w-[700px] lg:pt-[40px] lg:leading-[75px]">
            {services.headingFirst}{" "}
            <motion.div
              viewport={{ once: true }}
              initial={{ opacity: 0, x: 350 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ ease: "easeOut", duration: 1 }}
            >
              <span className=" font-bold left-1/2 -translate-x-1/2 text-black text-[45px] sm:text-[50px] md:text-[85px] text-opacity-1 md:-bottom-[102px] lg:bottom-0 lg:text-[110px]">
                {services.headingSecond}
              </span>
            </motion.div>
          </h2>
        </motion.div>

        <ul className="flex flex-wrap gap-y-[80px] gap-x-0 g mb-8 md:gap-x-[50px] md:gap-y-[80px] lg:gap-x-8 lg:gap-y-[90px]">
          {serviceCards.map(({ id, title, src, description}) => (
            <li
              key={id}
              className={`${isPriceItem && id > 4 ? 'hidden__item' : ''} mx-auto px-3 relative pt-[80px] text-center bg-lightgrey rounded-3xl w-[250px] h-[250px] sm:px-4 lg:w-[350px] lg:pt-[90px] bg:h-[300px]`}
            >
              <Image
                src={src}
                alt="nail"
                width={130}
                height={130}
                className=" absolute left-1/2 -translate-x-1/2 -top-[60px] border-4 rounded-full border-white"
              />
              <h2 className="md:text-lg font-medium mb-5 lg:mb-3 bg:text-2xl bg:mb-5">{title}</h2>
              <p className=" text-sm lg:text-base bg:text-lg">{description}</p>
            </li>
          ))}
        </ul>
        {isPriceItem && currentWidth < 1280 ? <button type='button' onClick={()=>{setIsPriceItem(false)}} className="block mb-10 mx-auto text-red font-medium md:text-xl ">{`${services.showMore}...`}</button> : ''}
        <OrderService locale={locale}/>
      </div>
    </section>
  );
};

export default Price;
