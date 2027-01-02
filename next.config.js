/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Projects now live on the home page; keep old links working.
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
    ];
  },
}

module.exports = nextConfig
