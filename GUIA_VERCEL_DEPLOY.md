# 🚀 Guia de Deploy no Vercel

## Projeto Publicado no GitHub: ✅ 
**Repository:** https://github.com/wilsonsilva1995/petshop.git

---

## Como Fazer Deploy no Vercel

### Opção 1: Deploy Automático (Recomendado)

1. **Acesse Vercel:**
   - Abra: https://vercel.com/new
   - Faça login com GitHub (se ainda não estiver logado)

2. **Importe o Repositório:**
   - Clique em "Import Git Repository"
   - Pesquise por "petshop"
   - Selecione `wilsonsilva1995/petshop`

3. **Configuração do Projeto:**
   - **Framework Preset:** Next.js (será detectado automaticamente)
   - **Root Directory:** ./ (padrão)
   - **Build Command:** `next build` (padrão)
   - **Output Directory:** `.next` (padrão)
   - **Install Command:** `npm install` (padrão)

4. **Variáveis de Ambiente (opcional):**
   - Se não houver variáveis necessárias, deixe em branco

5. **Clique em "Deploy"**
   - Vercel iniciará o build automaticamente
   - Após alguns minutos, seu site estará online!

### Opção 2: Deploy via CLI (Avançado)

```bash
# Instale Vercel CLI globalmente
npm install -g vercel

# Na pasta do projeto
cd c:\Users\wilso\Documents\petshop

# Faça deploy
vercel

# Siga as instruções interativas
```

---

## ✅ Checklist Pré-Deploy

- ✅ Projeto commitado no GitHub
- ✅ Build funciona localmente: `npm run build`
- ✅ Sem erros TypeScript
- ✅ Todas as rotas retornam 200 OK
- ✅ Metadados SEO configurados
- ✅ `.env.example` documentado
- ✅ README com instruções

---

## 📊 Informações do Projeto

| Item | Valor |
|------|-------|
| **Framework** | Next.js 16.2.7 |
| **Runtime** | Node.js |
| **Language** | TypeScript |
| **CSS** | Tailwind CSS |
| **Banco de Dados** | Nenhum (Estático) |
| **Roteamento** | App Router |
| **Build** | ~3-5 segundos |

---

## 🔗 URLs Após Deploy

Após deploy bem-sucedido, seu projeto estará disponível em:

- **URL Principal:** `https://petshop-[random].vercel.app`
- **Domínio Customizado:** Configure em Project Settings > Domains

---

## 📝 Dicas Importantes

### Após o primeiro deploy:

1. **Configurar Domínio Customizado:**
   - Vercel Dashboard → Project → Settings → Domains
   - Adicione seu domínio personalizado

2. **CI/CD Automático:**
   - Todo push em `main` faz deploy automático
   - Desative em Project Settings se desejar

3. **Monitoramento:**
   - Vercel oferece logs e analytics gratuitos
   - Acesse em Project → Deployments

### Se houver problema:

1. Verifique os logs: Project → Deployments → [seu deployment] → Logs
2. Confirme que `npm run build` funciona localmente
3. Valide variáveis de ambiente se houver `.env` necessário

---

## 🎉 Próximos Passos

1. ✅ Fazer deploy no Vercel
2. Adicionar domínio customizado (se tiver)
3. Configurar SSL/HTTPS (automático no Vercel)
4. Monitorar performance em Vercel Analytics

**Sucesso no deploy! 🚀**
