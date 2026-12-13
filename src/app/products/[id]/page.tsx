
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Tag,
  Package,
  ShoppingCart,
} from "lucide-react";

import ZoomImage from "@/utils/zoom-image/ZoomImage";
import { getProductById, getProducts } from "@/lib/products";

import styles from "./productDetails.module.scss";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

const SITE_URL = "https://rezanikafarin1937.github.io/taj-sport";

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({
    id: String(product.id),
  }));
}

// export const revalidate = 300;

const stripHtml = (html: string = "") =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;/g, "’")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/\s+/g, " ")
    .trim();

const formatPrice = (price: string, minorUnit: number) => {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "";

  return new Intl.NumberFormat("fa-IR").format(
    amount / Math.pow(10, minorUnit),
  );
};

const removeVideo = (html: string) =>
  html.replace(/<video\b[^>]*>[\s\S]*?<\/video>/gi, "");

const ProductDetails = async ({ params }: PageProps) => {
  const { id } = await params;

  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await getProductById(productId);

  if (!product) {
    notFound();
  }

  const category =
    product.categories?.[0]?.name || "تجهیزات ورزشی";

  const prices = product.prices;

  const currency =
    prices?.currency_suffix || prices?.currency_symbol || "";

  const currentPrice = prices
    ? formatPrice(prices.price, prices.currency_minor_unit)
    : "";

  const regularPrice = prices
    ? formatPrice(prices.regular_price, prices.currency_minor_unit)
    : "";

  const regularPriceNumber = prices
    ? Number(prices.regular_price)
    : 0;

  const currentPriceNumber = prices
    ? Number(prices.price)
    : 0;

  const hasSale =
    Boolean(prices) &&
    Boolean(product.on_sale) &&
    regularPriceNumber > currentPriceNumber &&
    regularPriceNumber > 0;

  const discountPercent = hasSale
    ? Math.round(
        ((regularPriceNumber - currentPriceNumber) /
          regularPriceNumber) *
          100,
      )
    : 0;

  const description = removeVideo(
    product.description || product.short_description,
  );

  const plainDescription = stripHtml(description);

  const productUrl = `${SITE_URL}/products/${product.id}/`;

  const productImages =
    product.images
      ?.map((image) => image.src)
      .filter(Boolean) || [];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: plainDescription,
    image: productImages,
    sku: product.sku || String(product.id),
    category,

    brand: {
      "@type": "Brand",
      name: "تاج اسپرت",
    },

    url: productUrl,

    ...(prices &&
    Number.isFinite(currentPriceNumber) &&
    prices.currency_code
      ? {
          offers: {
            "@type": "Offer",
            url: product.permalink,
            price:
              currentPriceNumber /
              Math.pow(10, prices.currency_minor_unit),
            priceCurrency: prices.currency_code,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <main className={styles.productDetails}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
          <Link href="/">خانه</Link>
          <ArrowLeft size={15} />
          <Link href="/products/">محصولات</Link>
          <ArrowLeft size={15} />
          <span>{product.name}</span>
        </nav>

        {/* Product */}
        <section className={styles.product}>
          <div className={styles.gallery}>
            <div className={styles.parent__image}>
              <ZoomImage
                images={product.images}
                title={product.name}
              />
            </div>
          </div>

          <div className={styles.content}>
            <span className={styles.category}>
              <Tag size={15} />
              {category}
            </span>

            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.productCode}>
              <Package size={17} />
              <span>کد محصول:</span>
              <strong>{product.sku || product.id}</strong>
            </div>

            <div className={styles.divider} />

            {/* Price */}
            <div className={styles.priceSection}>
              {hasSale && (
                <div className={styles.oldPrice}>
                  <span>
                    {regularPrice} {currency}
                  </span>

                  <span className={styles.discount}>
                    {formatPrice(
                      String(
                        regularPriceNumber -
                          currentPriceNumber,
                      ),
                      prices!.currency_minor_unit,
                    )}{" "}
                    {currency} تخفیف
                  </span>
                </div>
              )}

              <div className={styles.currentPrice}>
                <strong>{currentPrice}</strong>
                <span>{currency}</span>

                {hasSale && (
                  <span className={styles.discountBadge}>
                    {discountPercent}٪ تخفیف
                  </span>
                )}
              </div>
            </div>

            <div className={styles.divider} />

            {/* Product Info */}
            <div className={styles.features}>
              <div>
                <Check size={17} />
                <span>تولیدکننده: تاج اسپرت</span>
              </div>

              <div>
                <Check size={17} />
                <span>کیفیت ساخت مناسب</span>
              </div>

              <div>
                <Check size={17} />
                <span>امکان دریافت اطلاعات و مشاوره خرید</span>
              </div>
            </div>

            {/* Buy Button */}
            <a
              href={product.permalink}
              className={styles.buyButton}
            >
              <ShoppingCart size={20} />
              خرید این محصول از فروشگاه
              <ArrowLeft size={19} />
            </a>

            <p className={styles.buyNote}>
              برای ثبت سفارش و تکمیل خرید، به فروشگاه رسمی تاج اسپرت
              هدایت می‌شوید.
            </p>
          </div>
        </section>

        {/* Description */}
        {description && (
          <section className={styles.descriptionSection}>
            <h2>معرفی محصول</h2>

            <div
              className={styles.description}
              dangerouslySetInnerHTML={{
                __html: description,
              }}
            />
          </section>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
    </main>
  );
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;

  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return {
      title: "محصول پیدا نشد | تاج اسپرت",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const product = await getProductById(productId);

  if (!product) {
    return {
      title: "محصول پیدا نشد | تاج اسپرت",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const description = stripHtml(
    product.short_description || product.description,
  ).slice(0, 160);

  const canonicalUrl = `/products/${product.id}/`;

  return {
    title: `${product.name} | تاج اسپرت`,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: `${product.name} | تاج اسپرت`,
      description,
      url: canonicalUrl,
      type: "website",
      locale: "fa_IR",
      siteName: "تاج اسپرت",

      images: product.images?.[0]?.src
        ? [
            {
              url: product.images[0].src,
              alt: product.name,
            },
          ]
        : [],
    },
  };
}

export default ProductDetails;
