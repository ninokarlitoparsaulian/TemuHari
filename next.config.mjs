/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // Batas ukuran body untuk server action (form admin berisi foto, maks 5 MB).
    serverActions: { bodySizeLimit: "6mb" },
  },
};

export default nextConfig;
