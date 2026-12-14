/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images-api.nasa.gov",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

// module.exports = nextConfig
export default nextConfig;
