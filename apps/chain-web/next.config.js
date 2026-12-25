/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites(){
        return [
            {
                source: "/api/:path*",
                destination: "http://localhost:8080/:path*"
            }
        ]
    },
    transpilePackages : [
        "@repo/ui"
    ],
    images : {
        remotePatterns : [
            {
                protocol : "https",
                hostname : "images.unsplash.com"
            }
        ]
    }
};

export default nextConfig;
