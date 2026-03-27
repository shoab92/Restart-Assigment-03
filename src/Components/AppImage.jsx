import React, { useState } from 'react';

const domainMap = {
  WhatsApp: 'whatsapp.com',
  Instagram: 'instagram.com',
  Facebook: 'facebook.com',
  TikTok: 'tiktok.com',
  YouTube: 'youtube.com',
  Spotify: 'spotify.com',
  Netflix: 'netflix.com',
  Uber: 'uber.com',
  Amazon: 'amazon.com',
  'Google Maps': 'google.com',
  Slack: 'slack.com',
  Twitter: 'twitter.com',
  LinkedIn: 'linkedin.com',
  Snapchat: 'snapchat.com',
  Tinder: 'tinder.com',
  Pinterest: 'pinterest.com',
  Duolingo: 'duolingo.com',
  Reddit: 'reddit.com',
  Discord: 'discord.com',
};

function slugify(title = '') {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function deriveDomain(companyName = '') {
  const clean = companyName.toLowerCase().split(/[, ]+/)[0];
  if (!clean) return '';
  if (clean.includes('.')) return clean;
  return `${clean}.com`;
}

const AppImage = ({ item, alt, className, ...rest }) => {
  const slug = slugify(item?.title || 'app');
  const companyDomain = domainMap[item?.title] || deriveDomain(item?.companyName || '');

  const candidates = [
    `/raw-images/${slug}.png`,
    `/raw-images/${slug}.webp`,
    `/raw-images/${slug}.jpg`,
    item?.image || null,
    companyDomain ? `https://logo.clearbit.com/${companyDomain}` : null,
    '/raw-images/logo.png',
  ].filter(Boolean);

  const [idx, setIdx] = useState(0);
  const src = candidates[idx];

  const handleError = () => {
    if (idx < candidates.length - 1) setIdx((i) => i + 1);
  };

  return (
    <img src={src} alt={alt || item?.title} className={className} onError={handleError} {...rest} />
  );
};

export default AppImage;
