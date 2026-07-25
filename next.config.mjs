/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
      {
        source: '/results:year.html',
        destination: '/results?year=:year',
        permanent: true,
      },
      {
        source: '/results:year',
        destination: '/results?year=:year',
        permanent: true,
      },
      {
        source: '/kadiresults:year.html',
        destination: '/kadiresults?year=:year',
        permanent: true,
      },
      {
        source: '/kadiresults:year',
        destination: '/kadiresults?year=:year',
        permanent: true,
      },
      {
        source: '/old-results:year.html',
        destination: '/old-results?year=:year',
        permanent: true,
      },
      {
        source: '/old-results:year',
        destination: '/old-results?year=:year',
        permanent: true,
      }
    ];
  },
};

export default nextConfig;
