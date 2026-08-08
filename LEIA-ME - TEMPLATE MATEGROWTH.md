# Template MateGrowth — Empresas de Limpeza

Esta pasta é a base oficial para novos sites de empresas de limpeza da MateGrowth.

Ela mantém o layout, as páginas de serviços, as páginas de cidades, o sistema de Estimate + Booking, o botão de SMS, o bloco de reviews, SEO técnico e responsividade aprovados no projeto da LM Home Cleaning.

## Regra principal

Nunca publique esta pasta diretamente. Para cada nova empresa, crie uma cópia com um novo nome e substitua todos os dados do cliente anterior.

## Processo para um novo cliente

1. Duplique esta pasta e renomeie a cópia com o nome da nova empresa.
2. Copie `client-setup.example.json` como `client-setup.json`.
3. Preencha todos os campos do novo cliente.
4. Troque o logotipo, favicon, imagens do hero, imagens de serviços, Before/After, mapa e imagem social.
5. Adapte os textos das páginas de serviços para os serviços realmente oferecidos.
6. Adapte as três páginas locais para as cidades prioritárias do cliente.
7. Substitua os reviews somente por avaliações reais e publicadas.
8. Atualize Google Analytics, Search Console, sitemap e perfil do Google Business.
9. Execute a conferência final antes de publicar.

## Dados obrigatórios

- Nome oficial e nome curto da empresa
- Telefone visível e telefone no formato internacional
- E-mail
- Domínio com HTTPS
- Link do Estimate
- Link do Booking
- Link direto do Google Reviews
- Instagram e outras redes existentes
- Cidade-base, estado e área principal
- Três cidades prioritárias para SEO
- Cor principal
- Google Analytics GA4
- Horários e serviços oferecidos
- Três reviews reais, nomes e quantidade total no Google

## Imagens que sempre devem ser revisadas

- `assets/images/logo.png`
- `favicon.ico` e `apple-touch-icon.png`
- Imagens do hero da home
- Quatro imagens dos heros de serviços
- Três imagens dos heros de cidades
- `assets/images/service-area-map.png`
- Imagens Before/After
- `assets/images/og-image.jpg`

## Conferência antes de publicar

- Pesquisar em toda a pasta pelo nome da empresa anterior
- Pesquisar pelo telefone, e-mail e domínio anteriores
- Conferir Estimate, Booking, SMS e Google Reviews
- Conferir títulos, descriptions, canonical e schema de todas as páginas
- Conferir nomes e links das cidades
- Conferir `robots.txt`, `sitemap.xml` e `_redirects`
- Testar desktop e celular
- Testar formulário, menus, Estimate, Booking e Text Us
- Confirmar que nenhum review falso ou antigo permanece
- Enviar o sitemap no Google Search Console

## Arquivos de apoio

- `client-setup.example.json`: ficha dos dados do novo cliente.
- `audit-template.mjs`: procura dados da LM que não podem aparecer no novo site.
- `TEMPLATE-INVENTORY.md`: inventário das páginas e componentes incluídos.

Quando a nova empresa chegar, a MateGrowth pode preencher a ficha e adaptar esta base sem reconstruir o site do zero.
