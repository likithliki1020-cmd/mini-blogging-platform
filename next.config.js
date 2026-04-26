/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "images.unsplash.com"           },
      { protocol: "https", hostname: "res.cloudinary.com"            },
      { protocol: "https", hostname: "cdn.sanity.io"                 },
      { protocol: "https", hostname: "i.imgur.com"                   },
      { protocol: "https", hostname: "picsum.photos"                 },
      { protocol: "https", hostname: "placehold.co"                  },
    ],
  },
};

export default nextConfig;