/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async redirects() {
  return [
    {
      source: "/contact",
      destination: "/",
      permanent: true,
    },
  ];
}
};

export default nextConfig;
