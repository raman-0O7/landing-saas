"use client";

import Image from "next/image";
import productImage from "@/assets/product-image.png";
import pyramidImage from "@/assets/pyramid.png";
import tubeImage from "@/assets/tube.png";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const ProductShowcase = () => {
  const productRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: productRef,
    offset: ["start end", "end start"]
  })
  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150])
  return (
    <section ref={productRef} className="py-24 bg-gradient-to-b from-[#fff] to-[#d2dcff] overflow-x-clip">
      <div className="container">
        <div className="section-heading">
          <div className="flex justify-center">
            <div className="tag">Boost your productivity</div>
          </div>
          <h2 className="section-title mt-5">
            A more effective way to track progress
          </h2>
          <p className="section-description mt-5">Effortlessly turn your ideas into a fully functional, resposive, SaaS website in just minutes with this template</p>
        </div>
        <div className="relative">
          <Image src={productImage} alt="Product Image" className="mt-10" />
          <motion.img src={pyramidImage.src} alt="Pyramid Image" className="absolute -top-32 -right-36 hidden md:block" height={262} width={262} style={{ translateY }} />
          <motion.img src={tubeImage.src} alt="Tube Image" className="absolute bottom-24 -left-36 hidden md:block" width={248} height={248} style={{ translateY }} />
        </div>
      </div>
    </section>
  );
};
