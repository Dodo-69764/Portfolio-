/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/projects/fineprint-risk-analyzer", destination: "/projects/fineprint-contract-risk", permanent: true },
      { source: "/projects/solar-panel-optimization", destination: "/projects/solar-panel-placement", permanent: true },
      { source: "/projects/:slug(pqnk-farming-chatbot|visual-authenticity-system|liveness-detection|pakistani-cnic-detection)", destination: "/projects", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/assets/Danyal-Ahmed-resume.pdf", destination: "/assets/Danyal-Memon-resume.pdf", permanent: false }
    ];
  }
};

export default nextConfig;
