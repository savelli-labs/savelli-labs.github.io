# Savelli Labs — base institucional
Landing page original para uma empresa de automação, inteligência artificial e desenvolvimento web. **Savelli Labs é uma marca de trabalho, não uma marca registrada ou nome validado.** Troque pela marca definitiva dos fundadores.

## Executar localmente
Não há dependência de framework, instalação via npm, chave de API ou etapa de build.
```bash
python3 -m http.server 8000
```
Abra http://localhost:8000. Também é possível abrir index.html diretamente; para a função de copiar texto, prefira localhost/HTTPS.

## Estrutura
- index.html: página, seções de serviços, demonstração, processo, FAQ e contato.
- assets/style.css: tema, responsividade, animações e componentes. Ajuste as cores em :root.
- assets/app.js: configurações de marca, menu móvel, demonstrações simuladas e geração do resumo do projeto.
- assets/favicon.svg: símbolo provisório.
- .nojekyll: mantém a publicação estática direta.

## Publicar no GitHub Pages
Crie um novo repositório no GitHub. Extraia este ZIP, entre na pasta e execute:
```bash
git init
git add .
git commit -m "feat: base institucional da empresa de IA"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```
Substitua SEU-USUARIO e SEU-REPOSITORIO pelos dados reais. Se o repositório já contiver commits, clone primeiro e copie os arquivos, sem sobrescrever trabalho existente. No GitHub, em Settings > Pages, selecione Deploy from a branch, main e /(root). O endereço será fornecido pelo GitHub.

## Personalização
1. Defina nome e identidade visual próprios. Edite title, meta description, marca, aria-label no HTML e CONFIG.brand no JavaScript. Substitua o favicon.
2. Revise os serviços e o texto comercial conforme o portfólio real. Não há clientes fictícios, avaliações inventadas nem garantias de desempenho.
3. Configure CONFIG.contactEmail para habilitar um link mailto que abre o cliente de e-mail do visitante. O formulário funciona localmente, gerando um resumo copiável ou baixável; não envia nem armazena dados externamente. Para receber leads automaticamente, integre um backend seguro ou serviço de formulários, com tratamento de privacidade e consentimento apropriado.
4. As demonstrações são exemplos simulados sem chamadas a modelos de IA. Para disponibilizar um agente real, crie uma API no backend, com autenticação e limites de uso; jamais inclua segredos ou chaves em arquivos públicos do GitHub Pages.
5. Antes de lançar comercialmente, revise acessibilidade, conteúdo, segurança, marca, privacidade, contatos, domínio e comportamento em dispositivos reais.

## Validação
O projeto usa somente HTML, CSS e JavaScript vanilla. O JavaScript foi verificado com Node, e referências de arquivos, IDs, âncoras e estrutura HTML foram verificadas estaticamente. A aparência em navegador e o fluxo de leads em um backend ainda precisam de homologação.
