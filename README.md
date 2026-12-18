# Rosana Lopes · IA na Prática Médica

[Landing page](index.html) · [Apresentação interativa](apresentacao.html) · [Apresentação em PDF](assets/apresentacao-rosana-lopes.pdf)

O projeto é estático. Para hospedá-lo, use a raiz do repositório como diretório público, sem etapa de compilação. Para visualizar no computador, abra `index.html` ou execute `python -m http.server 8000` na raiz e acesse http://localhost:8000/.

## Apresentação presencial

Abra `apresentacao.html`. Clique na lâmina ou use a seta direita para revelar o próximo ponto. A seta esquerda volta. Use o sumário para escolher uma das 11 lâminas. O PDF mostra todos os pontos de cada lâmina.

## Materiais para uso offline

Baixe o arquivo desejado pelo botão **Download raw file** do GitHub e abra-o em um navegador.

- [Landing page e anamnese](offline/Consultoria-Rosana-Lopes.html)
- [Slides e anamnese](offline/Apresentacao-Rosana-Lopes.html)

Cada HTML dessa pasta contém imagens, fontes, scripts e o PDF da apresentação. Os links externos, como o WhatsApp, precisam de conexão.

## Anamnese

As respostas ficam em memória na página aberta. O visitante pode revisar o resumo, salvar um PDF no dispositivo ou abrir o WhatsApp com a mensagem preenchida e confirmar o envio. Não há banco de dados. Evite inserir dados de pacientes.

## Manutenção

Os dois HTML da raiz compartilham `brand.css`, `anamnese.js` e a pasta `assets/`. Os arquivos `lp.css` e `lp.js` controlam a página inicial. Os arquivos `deck.css` e `deck.js` controlam os slides. As versões offline e o PDF são cópias independentes e devem ser atualizados quando o conteúdo mudar.
