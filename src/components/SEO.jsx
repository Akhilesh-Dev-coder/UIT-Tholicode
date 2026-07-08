import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, url = "https://uittholicode.ac.in", type = "website" }) => {
  const defaultTitle = "UIT Tholicode | Regional Centre, Nedumangad | University of Kerala";
  const displayTitle = title ? `${title} | UIT Tholicode` : defaultTitle;
  
  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{displayTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content="UIT Tholicode" />
      
      {/* OpenGraph (Facebook / LinkedIn / WhatsApp) */}
      <meta property="og:title" content={displayTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="UIT Tholicode" />
      <meta property="og:image" content="https://uittholicode.ac.in/images/UIT-Logo.svg" />
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={displayTitle} />
      {description && <meta name="twitter:description" content={description} />}
    </Helmet>
  );
};

export default SEO;
