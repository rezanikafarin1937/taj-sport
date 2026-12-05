import styles from "./page.module.scss";
import Hero from "@/components/Hero/Hero";
import BestSellingProducts from "@/components/BestSellingProducts/BestSellingProducts";
// import Products from "@/components/Products/Products";
import WhyTajSport from "@/components/WhyTajSport/WhyTajSport";
import AboutPreview from "@/components/AboutPreview/AboutPreview";
import Gallery from "@/components/Gallery/Gallery";
import Blog from "@/components/Blog/Blog";
import ContactCTA from "@/components/ContactCTA/ContactCTA";


export default function Home() {
  return (
      <main>
        <Hero/>
        {/* <Products /> */}
        <BestSellingProducts />
        <WhyTajSport />
        <AboutPreview/>
        <Gallery />
        <Blog />
        <ContactCTA />
      </main>
      
  );
}
