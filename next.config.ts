import type { NextConfig } from "next";

const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

// Configuração do Next.js com minificação SWC e suporte a formatos de imagem modernos.