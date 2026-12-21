# Liga Brasileira de Softwares Acadêmicos Abertos e Soberanos

[Site da Liga](https://liga-softwares-academicos-abertos.github.io/Site/)

Catálogo de iniciativas da rede com autoria, licença e endereço de uso. O site é estático e não exige instalação de dependências.

## Publicação no GitHub Pages

1. Coloque o conteúdo do pacote na raiz do repositório, com index.html ao lado de assets, css e js. Inclua o arquivo oculto .nojekyll.
2. Confira as mudanças e envie os arquivos para a branch de publicação. Se o Pages já estiver configurado para a raiz de main, mantenha essa configuração.
3. Se ainda não estiver configurado, em Settings → Pages escolha Deploy from a branch, main e / (root).
4. Após a publicação, confira a página, o [mapa do site](https://liga-softwares-academicos-abertos.github.io/Site/sitemap.xml) e a [imagem de compartilhamento](https://liga-softwares-academicos-abertos.github.io/Site/assets/compartilhar.png).

## Manutenção

- Edite textos e fichas em index.html. Os links dos painéis apontam para o id de cada ficha. Use espaços em data-verbo para listar várias áreas e atualize o rótulo visível e data-busca.
- Ao alterar a lista de iniciativas, atualize também os contadores e a lista ItemList no início do HTML. Os totais das áreas podem se sobrepor.
- Guarde fotos, capturas e marcas nas subpastas de assets/imagens. Ao trocar uma imagem, confira o texto alternativo e suas dimensões.
- Os estilos estão em css/style.css e a interação em js/main.js. As fontes locais e suas licenças estão em assets/fontes.
- Ao mudar de endereço, atualize as URLs absolutas no HTML e no sitemap.xml. O mapa lista a página pública única. As seções são âncoras internas.
- Para testar localmente com Python, execute `python -m http.server 8000 --bind 127.0.0.1` na pasta do site e abra http://127.0.0.1:8000/.
