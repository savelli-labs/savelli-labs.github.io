# Savelli Labs — base institucional
Site estático da Savelli Labs para automação empresarial, agentes de IA, inteligência operacional e sistemas personalizados.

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

## Contato e publicação

O formulário só aparece após o JavaScript registrar o tratamento do envio. O resumo é local. A configuração de um endereço público em `CONFIG.contactEmail` habilita a abertura do cliente de e-mail após gerar o resumo. O visitante ainda precisa confirmar o envio. Não há servidor de captação, CRM ou confirmação de recebimento.

Antes de publicar, valide o canal comercial e a política de privacidade. Se mudar o domínio, atualize a URL canônica, Open Graph, JSON-LD, robots.txt e sitemap.xml. Não inclua segredos nos arquivos públicos.

## Testes

Com Python, Playwright para Python e Chromium instalados, execute o servidor na raiz do repositório e rode em outro terminal:

```sh
node --check assets/app.js
python3 tests/site.py
```

Os testes usam dados fictícios e verificam layout, navegação, serviços, demonstrações, geração e download do resumo e o comportamento sem JavaScript.

## Laboratório e calculadora

Os cinco conceitos interativos, o comparativo de compras e os segmentos estão em `assets/lab.js` e `assets/lab.css`. A troca de produto reinicia a simulação. O Assist consulta regras e exemplos locais, sem modelo de IA ou transmissão de perguntas.

Horas mensais recuperáveis = colaboradores × horas manuais diárias por pessoa × dias úteis × percentual / 100. O equivalente financeiro usa o custo por hora. O ano considera 12 meses idênticos. Os valores digitados na calculadora não são anexados ao resumo.

O objeto `CONFIG` no início de `assets/app.js` aceita apenas dados públicos. Defina `whatsapp` com DDI, DDD e número, somente dígitos, e `contactEmail` com o endereço comercial. Campos vazios mantêm as ações ocultas. O visitante abre o aplicativo escolhido com o resumo preenchido e confirma o envio por conta própria.

## Páginas de soluções

Cada diretório em `solucoes/` contém uma página estática. O parâmetro `solucao` corresponde ao atributo `data-slug` da opção no formulário. O parâmetro `demo` corresponde ao nome do produto no laboratório. Os links usam apenas identificadores públicos. Ao mudar o domínio, revise também as páginas internas e o sitemap. A página 404 pressupõe hospedagem na raiz do domínio.
