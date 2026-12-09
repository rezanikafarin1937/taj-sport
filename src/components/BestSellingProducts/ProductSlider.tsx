
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";

import ProductCarouselCard from "@/components/ProductCarouselCard/ProductCarouselCard";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./productSlider.module.scss";

type Product = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  short_description: string;
  images: {
    id: number;
    src: string;
    alt: string;
  }[];
  categories: {
    id: number;
    name: string;
    slug: string;
  }[];
};

type ProductSliderProps = {
  products: Product[];
};

const ProductSlider = ({ products }: ProductSliderProps) => {
  return (
    <div className={styles.slider}>
      <Swiper
        dir="rtl"
        modules={[Navigation, Pagination, A11y, Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={products.length > 1}
        navigation
        pagination={{
          clickable: true,
        }}
        spaceBetween={20}
        slidesPerView={1.15}
        slidesPerGroup={1}
        watchOverflow
        breakpoints={{
          480: {
            slidesPerView: 1.5,
            spaceBetween: 18,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          992: {
            slidesPerView: 3,
            spaceBetween: 22,
          },
          1250: {
            slidesPerView: 3.5,
            spaceBetween: 24,
          },
        }}
        className={styles.swiper}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCarouselCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductSlider;




// "use client";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, A11y } from "swiper/modules";

// import ProductCarouselCard from "@/components/ProductCarouselCard/ProductCarouselCard";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// import styles from "./productSlider.module.scss";

// type Product = {
//   id: number;
//   name: string;
//   slug: string;
//   permalink: string;
//   short_description: string;
//   images: {
//     id: number;
//     src: string;
//     alt: string;
//   }[];
//   categories: {
//     id: number;
//     name: string;
//     slug: string;
//   }[];
// };

// type ProductSliderProps = {
//   products: Product[];
// };

// const ProductSlider = ({ products }: ProductSliderProps) => {
//   return (
//     <div className={styles.slider}>
//       <Swiper
//         dir="rtl"
//         modules={[Navigation, Pagination, A11y]}
//         autoplay={{
//           delay: 3000,
//           disableOnInteraction: false,
//         }}

//         navigation
//         pagination={{
//           clickable: true,
//         }}
//         spaceBetween={20}
//         slidesPerView={1.15}
//         slidesPerGroup={1}
//         watchOverflow
//         breakpoints={{
//           480: {
//             slidesPerView: 1.5,
//             spaceBetween: 18,
//           },
//           640: {
//             slidesPerView: 2,
//             spaceBetween: 20,
//           },
//           992: {
//             slidesPerView: 3,
//             spaceBetween: 22,
//           },
//           1250: {
//             slidesPerView: 3.5,
//             spaceBetween: 24,
//           },
//         }}
//         className={styles.swiper}
//       >
//         {products.map((product) => (
//           <SwiperSlide key={product.id}>
//             <ProductCarouselCard product={product} />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default ProductSlider;
