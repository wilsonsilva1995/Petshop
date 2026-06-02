# Pet Shop Dev

Plataforma online para Pet Shop Dev com serviços de banho, tosa, consulta veterinária, vacinação, hotel para pets e mais.

## Sobre o Projeto

Este é um projeto Next.js moderno que apresenta os serviços de um pet shop, com design responsivo e experiência de usuário otimizada.

## Tecnologias Utilizadas

- [Next.js 16](https://nextjs.org) - Framework React
- [TypeScript](https://www.typescriptlang.org) - Tipagem estática
- [Tailwind CSS](https://tailwindcss.com) - Estilização
- [AOS (Animate On Scroll)](https://michalsnik.github.io/aos) - Animações
- [Embla Carousel](https://www.emblacarousel.com) - Carrossel
- [Lucide React](https://lucide.dev) - Ícones
- [Phosphor Icons](https://phosphoricons.com) - Mais ícones

## Início Rápido

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <seu-repositorio>

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

## Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm start        # Inicia servidor de produção
npm run lint     # Executa linter TypeScript
```

## Deploy

### Vercel (Recomendado)

Este projeto é otimizado para deploy no Vercel:

```bash
npm run build
```

Faça push para seu repositório GitHub e conecte-o no [Vercel Dashboard](https://vercel.com).

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx        # Layout principal
│   ├── page.tsx          # Página inicial
│   ├── _components/      # Componentes da página inicial
│   ├── contatos/         # Página de contatos
│   └── sobre/            # Página sobre
├── components/
│   └── ui/               # Componentes reutilizáveis
├── lib/
│   └── utils.ts          # Utilitários
└── app/
    └── globals.css       # Estilos globais
```

## Páginas

- `/` - Página inicial com serviços, sobre e depoimentos
- `/contatos` - Página de contatos
- `/sobre` - Página sobre o pet shop

## Contato

Email: wilsonavengers595@gmail.com
WhatsApp: (081) 99793-1564

## Licença

Este projeto está sob a licença MIT.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
