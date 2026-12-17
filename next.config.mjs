/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // Batas ukuran body untuk server action (form admin berisi foto, maks 4 MB).
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
