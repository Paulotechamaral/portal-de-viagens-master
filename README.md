Relatório de Otimização de Performance — Portal de Viagens

O Portal de Viagens é uma aplicação desenvolvida em Next.js com TypeScript que apresenta destinos turísticos com informações e imagens. O projeto foi analisado e otimizado com foco em melhorar o desempenho, reduzir o tempo de carregamento e diminuir o peso do JavaScript entregue ao cliente.

Analise Inicial(antes da otimização)

ferramentas utilizadas: google chrome devtools- aba lightouse
| Métrica        | Pontuação |
| -------------- | --------- |
| Desempenho     | **48**    |
| Acessibilidade | 90        |
| Boas práticas  | 92        |
| SEO            | 100       |


Principais gargalos encontrados-

1- tempo de execução do javascript elevado:
scripts e componentes sendo carregador de forma sincrona.
2- trabalho excessivo da thread principal:
renderização inicial pesada devido a imagens e componentes nao otimizados
3-imagens nao otimizadas
arquivos .jpg e .png sem compressao e sem laze loading
4- codigo legado e js redundante
compilação typescript gerando js antigo
5- css global carregado em todas as paginas
bloqueando parcialmente a renderização
6-pagina impedia restauração de cache
uso de scripts e navegação sem prefetch

# otimizações aplicadas

lazy loading e carregamento dinamico
- implementado carregamento dinamico do componente layout (index.tsx):

# const Layout = dynamic(() => import('../components/Layout'), { ssr: true }); #

Otimização de imagens
Substituição de <img> por next/image em CardDestino.tsx:
# <Image src={destino.imagem} alt={destino.nome} width={400} height={250} loading="lazy" />#
Conversão das imagens para formato .webp e uso de lazy loading.

Minificação e build otimizado

Ativado o SWC Minify no next.config.ts:

# swcMinify: true,
# images: { formats: ["image/avif", "image/webp"] },

Atualizado o target do TypeScript:
# "target": "ES2020"

Removido JS legado e reduzido código entregue.

Otimização de CSS

Removidos estilos não utilizados em globals.css.

Aplicada minificação via build Next.js (next build).

Prefetch e cache

Adicionado prefetch em links de navegação:

# <Link href="/destinos" prefetch={true}>Ver Destinos</Link>
Melhorou o tempo de transição entre páginas

