import { Helmet } from 'react-helmet-async';
import { siteConfig } from './siteConfig';

export const SEO = ({ title, description, image, url }) => {
  const siteTitle = title 
    ? `${title} | ${siteConfig.name}`
    : siteConfig.meta.title;
  
  const siteDescription = description || siteConfig.meta.description;
  const siteImage = image || siteConfig.meta.image;
  const siteUrl = url || siteConfig.meta.siteUrl;

  return (
    <Helmet>
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={siteImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={siteUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />
    </Helmet>
  );
};
