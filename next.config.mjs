/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    minimumCacheTTL: 31536000,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tekacademy.s3.us-east-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "teksacademynewwebsite.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "s3-eu-west-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "teksacademy.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "teksacademy.s3.ap-south-1.amazonaws.com",
      },
    ],
    // Add deviceSizes for better responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
 
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/courses/bangalore/best-data-analytics-course",
        destination: "/courses/bangalore/data-analytics-course-training",
        permanent: true,
      },
      {
        source: "/courses/kompally/data-analytics-course-training",
        destination: "/courses/kompally/best-data-analytics-course",
        permanent: true,
      },
      {
        source: "/courses/secunderabad/best-data-analytics-course-training",
        destination: "/courses/secunderabad/data-analytics-course-training",
        permanent: true,
      },
      {
        source: "/blogs/data-scientist-career",
        destination: "/blogs/data-scientist-career-journey",
        permanent: true,
      },
      {
        source: "/blogs/genai-data-analytics-course-2025",
        destination: "/blogs/genai-data-analytics-course-2026",
        permanent: true,
      },
      {
        source: "/blogs/full-stack-python-developer-skills-2026",
        destination: "/blogs/full-stack-python-developer-skills",
        permanent: true,
      },
      {
        source: "/blogs//top-digital-marketing-activities-for-beginners",
        destination: "/blogs/digital-marketing-activities-for-beginners",
        permanent: true,
      },
      {
        source: "/blogs/top-digital-marketing-activities-for-beginners",
        destination: "/blogs/digital-marketing-activities-for-beginners",
        permanent: true,
      },
      {
        source: "/branch/software-training-institute-kompally",
        destination: "/branch/best-software-training-institute-kompally",
        permanent: true,
      },
      {
        source: "/courses/secunderabad/sap-sd-training",
        destination: "/courses/secunderabad/sap-sd-course",
        permanent: true,
      },
    ];
  },
};
 
export default nextConfig;