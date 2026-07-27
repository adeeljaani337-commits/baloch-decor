import { Product } from '../types';

export const updateSEO = ({
  title,
  description,
  keywords,
  image,
  url,
  product
}: {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  product?: Product;
}) => {
  const defaultTitle = 'BALOCH DECOR — Premium Automobile Decoration & Custom Accessories';
  const defaultDesc = 'Baloch Decor offers premium car seat covers, 3D floor mats, ambient RGB lighting, Android display panels, multimedia sound systems, and custom car decoration accessories in Pakistan.';
  const defaultKeywords = [
    'Automobile Decoration',
    'Car Decoration',
    'Car Seat Covers',
    'Luxury Car Interior',
    'Car Accessories',
    'Auto Interior Decoration',
    'Car Interior Accessories',
    'Automobile Accessories',
    'Luxury Car Decoration',
    'Baloch Decor',
    'WhatsApp Car Accessories'
  ];

  const finalTitle = title ? `${title} | Baloch Decor` : defaultTitle;
  const finalDesc = description || defaultDesc;
  const finalKeywords = keywords ? keywords.join(', ') : defaultKeywords.join(', ');
  const finalImage = image || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200';
  const finalUrl = url || window.location.href;

  document.title = finalTitle;

  // Meta tags helper
  const setMeta = (selector: string, attr: string, value: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      if (selector.includes('[name=')) {
        const name = selector.match(/\[name="([^"]+)"\]/)?.[1];
        if (name) el.setAttribute('name', name);
      } else if (selector.includes('[property=')) {
        const prop = selector.match(/\[property="([^"]+)"\]/)?.[1];
        if (prop) el.setAttribute('property', prop);
      }
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', finalDesc);
  setMeta('meta[name="keywords"]', 'content', finalKeywords);
  setMeta('meta[property="og:title"]', 'content', finalTitle);
  setMeta('meta[property="og:description"]', 'content', finalDesc);
  setMeta('meta[property="og:image"]', 'content', finalImage);
  setMeta('meta[property="og:url"]', 'content', finalUrl);
  setMeta('meta[property="og:type"]', 'content', product ? 'product' : 'website');
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'content', finalTitle);
  setMeta('meta[name="twitter:description"]', 'content', finalDesc);
  setMeta('meta[name="twitter:image"]', 'content', finalImage);

  // Schema.org JSON-LD
  let jsonLdScript = document.getElementById('baloch-schema-jsonld') as HTMLScriptElement;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'baloch-schema-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }

  const schemaData = product
    ? {
        '@context': 'https://schema.org/',
        '@type': 'Product',
        name: product.name,
        image: product.images,
        description: product.fullDetails || product.shortDescription,
        brand: {
          '@type': 'Brand',
          name: 'Baloch Decor'
        },
        offers: {
          '@type': 'Offer',
          url: finalUrl,
          priceCurrency: 'PKR',
          price: product.price,
          itemCondition: 'https://schema.org/NewCondition',
          availability:
            product.stockStatus === 'In Stock'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock'
        }
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'AutoPartsStore',
        name: 'Baloch Decor',
        image: finalImage,
        telePhone: '03007418315',
        priceRange: 'PKR 1000 - 100000',
        description: defaultDesc,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'PK'
        }
      };

  jsonLdScript.text = JSON.stringify(schemaData);
};
