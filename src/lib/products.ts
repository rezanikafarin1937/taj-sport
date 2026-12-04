
const API_URL =
  "https://tajsportss.ir/wp-json/wc/store/v1/products";

export type ProductImage = {
  id: number;
  src: string;
  thumbnail: string;
  srcset: string;
  sizes: string;
  name: string;
  alt: string;
};

export type ProductCategory = {
  id: number;
  name: string;
  slug: string;
  link?: string;
};

export type ProductPrices = {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
  currency_suffix: string;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  type: string;
  short_description: string;
  description: string;
  on_sale: boolean;
  prices: ProductPrices;
  average_rating: string;
  review_count: number;
  images: ProductImage[];
  categories: ProductCategory[];
};

async function getProductsPage(page: number) {
  const response = await fetch(
    `${API_URL}?per_page=100&page=${page}`,
    {
      next: {
        revalidate: 300,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `خطا در دریافت محصولات: ${response.status}`
    );
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("ساختار پاسخ API معتبر نیست.");
  }

  const totalPages = Number(
    response.headers.get("X-WP-TotalPages") || 1
  );

  return {
    products: data as Product[],
    totalPages,
  };
}

export async function getProducts(): Promise<Product[]> {
  const firstPage = await getProductsPage(1);

  if (firstPage.totalPages <= 1) {
    return firstPage.products;
  }

  const remainingPages = await Promise.all(
    Array.from(
      { length: firstPage.totalPages - 1 },
      (_, index) => getProductsPage(index + 2)
    )
  );

  return [
    ...firstPage.products,
    ...remainingPages.flatMap(
      (page) => page.products
    ),
  ];
}



// export async function getProductBySlug(
//   slug: string
// ): Promise<Product | null> {
//   const products = await getProducts();

//   return products.find((product) => product.slug === slug) ?? null;
// }

// export async function getProductBySlug(
//   slug: string
// ): Promise<Product | null> {
//   const products = await getProducts();

//   console.log("Slug received:", slug);

//   console.log(
//     "Available slugs:",
//     products.map((product) => product.slug)
//   );

//   const product = products.find(
//     (product) => product.slug === slug
//   );

//   console.log("Found product:", product);

//   return product ?? null;
// }


export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const products = await getProducts();

  const normalizeSlug = (value: string) => {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };

  const normalizedSlug = normalizeSlug(slug);

  return (
    products.find(
      (product) =>
        normalizeSlug(product.slug) === normalizedSlug
    ) ?? null
  );
}
