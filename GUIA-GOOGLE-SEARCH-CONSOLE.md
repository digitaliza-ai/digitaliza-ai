# 🚀 Guia Rápido: Google Search Console

## Passo a Passo para Indexar seu Site no Google

### 1️⃣ Acesse o Google Search Console
- URL: https://search.google.com/search-console
- Faça login com sua conta Google (Gmail)
- Se não tiver, crie uma conta gratuita

### 2️⃣ Adicione sua Propriedade
1. Clique em **"Adicionar Propriedade"**
2. Escolha **"Prefixo do URL"**
3. Digite: `https://digitaliza-ai.vercel.app`
4. Clique em **"Continuar"**

### 3️⃣ Verifique a Propriedade

#### Opção A: Tag HTML (MAIS FÁCIL)
1. Escolha **"Tag HTML"**
2. Copie o código que aparece, exemplo:
   ```html
   <meta name="google-site-verification" content="SEU_CODIGO_AQUI" />
   ```
3. **Cole esse código no `<head>` do seu index.html**, logo após as outras meta tags
4. Faça o deploy no Vercel
5. Volte ao Search Console e clique em **"Verificar"**

#### Opção B: Domínio DNS (Alternativa)
1. Escolha **"Registro DNS"**
2. Copie o registro TXT
3. Adicione no painel do seu provedor de domínio (Vercel)
4. Aguarde propagação (pode levar algumas horas)
5. Clique em **"Verificar"**

### 4️⃣ Envie o Sitemap
1. No menu lateral, clique em **"Sitemaps"**
2. Digite: `sitemap.xml`
3. Clique em **"Enviar"**
4. Aguarde o Google processar (pode levar alguns minutos/horas)

### 5️⃣ Solicite Indexação das Páginas Principais
1. No menu lateral, clique em **"Inspeção de URL"**
2. Digite a URL completa de cada página:
   - `https://digitaliza-ai.vercel.app/`
   - `https://digitaliza-ai.vercel.app/pages/about.html`
   - `https://digitaliza-ai.vercel.app/pages/services.html`
   - `https://digitaliza-ai.vercel.app/pages/projects.html`
   - `https://digitaliza-ai.vercel.app/pages/partners.html`
   - `https://digitaliza-ai.vercel.app/pages/contact.html`
3. Clique em **"Solicitar indexação"** para cada uma
4. Aguarde a confirmação

### 6️⃣ Monitore os Resultados
Após alguns dias, você poderá ver:
- **Visão geral:** Resumo de desempenho
- **Desempenho:** Cliques, impressões, CTR, posição média
- **Cobertura:** Páginas indexadas e erros
- **Experiência:** Core Web Vitals

## ⏱️ Prazos Esperados
- **Verificação:** Imediato
- **Sitemap processado:** 1-24 horas
- **Primeiras páginas indexadas:** 1-7 dias
- **Indexação completa:** 1-4 semanas
- **Aparecer nos resultados:** 2-4 semanas

## 🎯 Exemplo de Meta Tag de Verificação

Após copiar o código do Google Search Console, seu `index.html` ficará assim:

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  
  <!-- Google Search Console Verification -->
  <meta name="google-site-verification" content="ABC123DEF456GHI789..." />
  
  <!-- SEO Meta Tags -->
  <title>Digitaliza Aí | Soluções Digitais Gratuitas...</title>
  <!-- resto do código... -->
</head>
```

## ✅ Checklist de Verificação

- [ ] Conta Google criada
- [ ] Search Console acessado
- [ ] Propriedade adicionada
- [ ] Tag HTML copiada
- [ ] Tag adicionada no index.html
- [ ] Deploy feito no Vercel
- [ ] Propriedade verificada com sucesso
- [ ] Sitemap.xml enviado
- [ ] 6 páginas principais solicitadas para indexação

## 🔍 Como Verificar se Está Funcionando

### Teste 1: Sitemap Acessível
Abra no navegador: `https://digitaliza-ai.vercel.app/sitemap.xml`
- ✅ Deve mostrar o XML com todas as páginas

### Teste 2: Robots.txt Acessível
Abra no navegador: `https://digitaliza-ai.vercel.app/robots.txt`
- ✅ Deve mostrar as instruções para crawlers

### Teste 3: Verificar Indexação (após alguns dias)
Pesquise no Google: `site:digitaliza-ai.vercel.app`
- ✅ Deve mostrar as páginas indexadas

### Teste 4: Rich Results
Acesse: https://search.google.com/test/rich-results
Cole a URL: `https://digitaliza-ai.vercel.app`
- ✅ Deve detectar os dados estruturados (Organization)

## 💡 Dicas Importantes

1. **Não altere a tag de verificação** após verificar - deixe no código permanentemente
2. **Mantenha o sitemap atualizado** - sempre que adicionar páginas
3. **Verifique semanalmente** o Search Console para ver o progresso
4. **Não se preocupe se demorar** - indexação leva tempo
5. **Crie conteúdo de qualidade** - ajuda na indexação

## 🆘 Problemas Comuns

### "Tag de verificação não encontrada"
- ✅ Certifique-se de ter feito deploy após adicionar a tag
- ✅ Verifique se a tag está dentro do `<head>`
- ✅ Aguarde alguns minutos e tente novamente

### "Sitemap não pode ser lido"
- ✅ Verifique se o sitemap está acessível no navegador
- ✅ Certifique-se de ter enviado apenas `sitemap.xml` (sem a URL completa)

### "Páginas não estão sendo indexadas"
- ✅ Aguarde mais tempo (pode levar semanas)
- ✅ Verifique se não há erros no Search Console
- ✅ Certifique-se de que o robots.txt está correto

## 📞 Precisa de Ajuda?
- Email: helio.kamakawa@ifpr.edu.br
- WhatsApp: (44) 3421-5400

---
**BOA SORTE! 🚀**

Seu site está 100% otimizado tecnicamente. Agora é só configurar o Search Console e aguardar a indexação!
