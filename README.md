# 🐾 Lar & Patas — Site de Adoção de Cães

Site fictício de adoção responsável desenvolvido para a Atividade 2 da semana final, integrando HTML semântico, CSS responsivo e JavaScript assíncrono com a **Dog CEO API**.

## O que o site faz
- Carrega automaticamente a lista de raças da Dog CEO API (traduzidas para o português no seletor e no catálogo completo em `racas.html`).
- Exibe 6 cães disponíveis para adoção com fotos reais da API e dados sorteados (nome, idade e porte).
- Permite filtrar cães por raça ou abrir o catálogo visual de todas as raças.
- Preenche automaticamente o formulário de adoção ao clicar em **"Conhecer e Adotar"** e realiza validação nativa dos dados antes de confirmar o pedido sem recarregar a página.

## Como abrir
1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Edge, Firefox) ou utilize a extensão **Live Server** no VS Code.

## Resultado dos Testes
1. **Console (F12):** Nenhum aviso de elemento obrigatório ou classe faltando no HTML/template.
2. **Filtro por raça:** Ao selecionar uma raça e clicar em "Buscar Amigo", os 6 cartões atualizam para a raça escolhida.
3. **Seleção de pet:** Clicar em "Conhecer e Adotar" preenche o campo bloqueado "Cão escolhido" e foca no formulário.
4. **Validação de formulário vazio:** O navegador bloqueia o envio e destaca os campos obrigatórios.
5. **Envio válido:** Exibe a mensagem de confirmação personalizada por 3 segundos após preencher todos os campos.
6. **Responsividade:** Layout adaptado para telas pequenas e dispositivos móveis sem quebra de leitura.
7. **Acessibilidade (`alt`):** Inspecionado via DevTools; todas as imagens recebem descrição dinâmica com nome e raça do cão.
8. **Modo Offline:** Ao simular perda de rede no DevTools, exibe mensagem clara de falha na conexão e reabilita o botão de busca.
9. **Sem recarregamento:** O uso de `preventDefault()` impede o recarregamento da página e a exposição de parâmetros na URL.
10. **Validação de telefone (`pattern`):** Digitar letras ou menos de 10 dígitos bloqueia o envio nativamente.

---

## Contexto da atividade

Este projeto foi desenvolvido como parte da **Atividade 2 da semana final do curso Técnico de Desenvolvimento de Sistemas do SENAI Centro 4.0**. A atividade tem como objetivo aplicar HTML semântico, formulários com validação nativa, consumo de API, JavaScript assíncrono, manipulação do DOM e tratamento de erros.

O projeto usa a **Dog CEO API**, que fornece a lista de raças e URLs de fotos dos cães. Os nomes, idades e portes exibidos nos cartões são definidos aleatoriamente pelo JavaScript. Não há envio de dados a um servidor: o formulário apenas apresenta uma confirmação fictícia na tela.

## Tecnologias utilizadas

- HTML5 semântico
- CSS3 responsivo
- JavaScript
- `fetch`, `async` e `await`
- JSON
- Dog CEO API
- Elemento `<template>`
- Validação nativa de formulários

## Requisitos para usar

### Programa necessário
- Navegador moderno: Google Chrome, Microsoft Edge ou Mozilla Firefox.
- Conexão com a internet para carregar raças e fotos da Dog CEO API.

### Opcional
- Visual Studio Code.
- Extensão **Live Server** para executar o projeto em um servidor local.

### Conhecimentos utilizados
- HTML para a estrutura da página.
- CSS para o visual e a responsividade.
- JavaScript para consumir a API e atualizar o DOM.

## Arquivos do projeto

```text
ProjetoLar&Patas/
├── index.html
├── racas.html
├── estilo.css
├── script.js
├── hero-pet.jpg
├── Atividade 2 - Site de Adocao.pdf
└── README.md
```

- `index.html`: página principal, filtro, cartões e formulário.
- `racas.html`: catálogo completo das raças.
- `estilo.css`: estilos, layout responsivo e aparência dos elementos.
- `script.js`: consulta à API, traduções, cartões e envio do formulário.
- `hero-pet.jpg`: imagem utilizada na seção principal.

## Passo a passo para executar

### Opção 1: abrir diretamente no navegador

1. Faça o download ou clone deste repositório.
2. Localize a pasta do projeto.
3. Abra o arquivo `index.html`.
4. Aguarde a conexão com a API e o carregamento dos cães.

### Opção 2: executar com Live Server no VS Code

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão **Live Server**, caso ainda não esteja instalada.
3. Abra o arquivo `index.html`.
4. Clique com o botão direito no editor.
5. Selecione **Open with Live Server**.
6. Acesse o endereço exibido pelo navegador.

## Como usar o site

1. Aguarde o seletor **Raça do companheiro** ser preenchido.
2. Selecione uma raça ou mantenha a opção **Todas as raças**.
3. Clique em **Buscar Amigo**.
4. Aguarde a atualização dos seis cartões.
5. Clique em **Conhecer e Adotar** no cão desejado.
6. Confirme que o nome e a raça foram preenchidos no campo **Cão escolhido**.
7. Informe nome, e-mail, telefone, tipo de moradia e motivo da adoção.
8. Marque o compromisso de cuidado.
9. Clique em **Enviar pedido de adoção**.
10. Leia a mensagem de confirmação exibida na página.

## Requisitos implementados

### Estrutura da página
- Uso de `header`, `nav`, `main`, `section` e `footer`.
- Menu com links para as áreas da página.
- Página principal e catálogo completo de raças.
- Aviso de que o site é fictício e não processa adoções reais.

### Filtro e catálogo
- Consulta à lista de raças da Dog CEO API.
- Exibição das raças em português.
- Busca de seis cães aleatórios.
- Possibilidade de filtrar por uma raça específica.
- Catálogo com todas as raças disponíveis.

### Cartões de cães
- Criação dos cartões por clonagem do elemento `<template>`.
- Foto real da API.
- Nome, idade e porte sorteados.
- Texto alternativo da imagem com nome e raça.

### Formulário
- Cão escolhido com campo somente leitura.
- Nome completo obrigatório.
- E-mail obrigatório no formato válido.
- Telefone com `pattern` de 10 ou 11 dígitos.
- Tipo de moradia em grupo de campos radio.
- Motivo da adoção em área de texto.
- Compromisso de cuidado com checkbox obrigatório.
- Envio controlado por JavaScript sem recarregamento.

## Recursos da JavaScript

- Consulta à API por `fetch`.
- Uso de `async` e `await`.
- Conversão da resposta em JSON.
- Limite de 8 segundos em cada consulta.
- Verificação do status HTTP e do campo `status` da API.
- Tratamento de falhas de rede e timeout.
- Tradução das raças da API para português.
- Manipulação de eventos com `addEventListener`.
- Bloqueio do envio padrão com `preventDefault()`.
- Resposta de confirmação removida automaticamente após 3 segundos.

## Endpoints utilizados

| Finalidade | Endpoint |
|---|---|
| Lista de raças | `https://dog.ceo/api/breeds/list/all` |
| Seis cães aleatórios | `https://dog.ceo/api/breeds/image/random/6` |
| Seis cães de uma raça | `https://dog.ceo/api/breed/{raca}/images/random/6` |

## Roteiro de testes

1. Abra o DevTools com `F12` e observe a aba Console.
2. Confirme que não há avisos de elementos obrigatórios ausentes.
3. Escolha uma raça no filtro e clique em **Buscar Amigo**.
4. Confirme que seis cartões foram atualizados.
5. Clique em **Conhecer e Adotar** e observe o preenchimento do campo **Cão escolhido**.
6. Tente enviar o formulário vazio e confirme o bloqueio do navegador.
7. Preencha todos os campos com dados válidos e envie.
8. Confirme a mensagem personalizada de sucesso.
9. Reduza a janela do navegador e verifique a responsividade.
10. Inspecione uma imagem e confirme o preenchimento do atributo `alt`.
11. Ative o modo offline na aba Rede do DevTools e faça uma nova busca.
12. Confirme a mensagem de falha e a reativação do botão após a tentativa.
13. No campo telefone, tente informar letras ou menos de 10 números.
14. Confirme que o navegador bloqueia o envio e que a página não recebe parâmetros na URL.

## Solução de problemas

- **Os cães não aparecem:** verifique a conexão com a internet e abra o Console do navegador.
- **A lista de raças não é carregada:** confirme se a Dog CEO API está acessível.
- **A imagem não carrega:** aguarde a API enviar a URL ou faça uma nova busca.
- **O formulário não envia:** selecione um cão, complete todos os campos e confirme o formato do telefone.
- **A imagem tem aparência incorreta:** confirme se o arquivo `hero-pet.jpg` está na pasta do projeto.
- **Há aviso no console:** confira se os IDs e classes estão escritos exatamente como definidos no HTML.
