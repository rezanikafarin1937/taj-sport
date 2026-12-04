import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import styles from "./productCard.module.scss";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

const formatPrice = (price: string, minorUnit: number) => {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "";

  return new Intl.NumberFormat("fa-IR").format(
    amount / Math.pow(10, minorUnit),
  );
};

const ProductCard = ({ product }: ProductCardProps) => {
  const image = product.images?.[0];
  const category = product.categories?.[0]?.name || "تجهیزات ورزشی";

  const prices = product.prices;
  const hasSale =
    product.on_sale &&
    prices?.sale_price &&
    prices.sale_price !== prices.regular_price;

  const regularPrice = prices
    ? formatPrice(prices.regular_price, prices.currency_minor_unit)
    : "";

  const currentPrice = prices
    ? formatPrice(prices.price, prices.currency_minor_unit)
    : "";

  const currency = prices?.currency_suffix || prices?.currency_symbol || "";

  return (
    <article className={styles.card}>
      <Link href={`/products/${product.slug}`} className={styles.button}>
       
        <div className={styles.imageWrapper}>
          {image?.src && (
            <Image
              src={image.src}
              alt={image.alt || product.name}
              fill
              sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 33vw"
              className={styles.image}
            />
          )}

          <span className={styles.category}>{category}</span>

          {hasSale && <span className={styles.discount}>تخفیف ویژه</span>}
        </div>
        <div className={styles.content}>
          <span className={styles.englishName}>TAJ SPORT</span>

          <h2 className={styles.title}>{product.name}</h2>

          <div className={styles.productInfo}>
            {product.sku && (
              <span>
                <Check size={14} />
                کد محصول: {product.sku}
              </span>
            )}

            {product.type && (
              <span>
                <Check size={14} />
                {product.type === "variable" ? "چندمدلی" : "تک‌مدل"}
              </span>
            )}
          </div>

          {prices && (
            <div className={styles.priceWrapper}>
              {hasSale && (
                <span className={styles.regularPrice}>
                  {regularPrice} {currency}
                </span>
              )}

              <strong className={styles.price}>
                {currentPrice} {currency}
              </strong>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;
