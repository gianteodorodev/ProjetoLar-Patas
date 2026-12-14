// Site de adoção – completo (JS 1 a JS 6) com tradução das raças para PT-BR

const API = "https://dog.ceo/api";
const QUANTIDADE = 6;

const NOMES = ["Thor", "Mel", "Bidu", "Luna", "Paçoca", "Nina", "Bob", "Amora",
  "Fred", "Pipoca", "Max", "Maya", "Toby", "Jade", "Zeca", "Frida"];
const PORTES = ["pequeno", "médio", "grande"];

// Dicionário de tradução (mantém o valor original em inglês para a API funcionar)
const TRADUCAO_RACAS = {
  affenpinscher: "Affenpinscher",
  african: "Cão Selvagem Africano",
  airedale: "Airedale Terrier",
  akita: "Akita",
  appenzeller: "Boiadeiro de Appenzell",
  australian: "Pastor Australiano",
  "australian shepherd": "Pastor Australiano",
  basenji: "Basenji",
  beagle: "Beagle",
  bluetick: "Bluetick Coonhound",
  borzoi: "Borzoi",
  bouvier: "Bouvier des Flandres",
  boxer: "Boxer",
  brabancon: "Petit Brabançon",
  briard: "Pastor de Brie (Briard)",
  buhund: "Buhund Norueguês",
  "buhund norwegian": "Buhund Norueguês",
  bulldog: "Buldogue",
  "bulldog boston": "Boston Terrier",
  "bulldog english": "Buldogue Inglês",
  "bulldog french": "Buldogue Francês",
  bullterrier: "Bull Terrier",
  "bullterrier staffordshire": "Staffordshire Bull Terrier",
  cattledog: "Boiadeiro Australiano",
  "cattledog australian": "Boiadeiro Australiano",
  chihuahua: "Chihuahua",
  chow: "Chow-Chow",
  clumber: "Clumber Spaniel",
  cockapoo: "Cockapoo",
  collie: "Collie",
  "collie border": "Border Collie",
  coonhound: "Coonhound",
  corgi: "Corgi",
  "corgi cardigan": "Welsh Corgi Cardigan",
  cotondetulear: "Coton de Tulear",
  dachshund: "Dachshund (Salsicha)",
  dalmatian: "Dálmata",
  dane: "Dogue Alemão",
  "dane great": "Dogue Alemão",
  deerhound: "Deerhound Escocês",
  "deerhound scottish": "Deerhound Escocês",
  dhole: "Cão-selvagem-asiático",
  dingo: "Dingo",
  doberman: "Dobermann",
  elkhound: "Elkhound Norueguês",
  "elkhound norwegian": "Elkhound Norueguês",
  entlebucher: "Boiadeiro de Entlebuch",
  eskimo: "Esquimó Americano",
  finnish: "Lapphund Finlandês",
  "finnish lapphund": "Lapphund Finlandês",
  frise: "Bichon Frisé",
  "frise bichon": "Bichon Frisé",
  germanshepherd: "Pastor Alemão",
  greyhound: "Galgo Inglês (Greyhound)",
  "greyhound italian": "Galgo Italiano",
  groenendael: "Pastor Belga Groenendael",
  havanese: "Bichon Havanês",
  hound: "Sabujo (Hound)",
  "hound afghan": "Galgo Afegão",
  "hound basset": "Basset Hound",
  "hound blood": "Bloodhound",
  "hound english": "Foxhound Inglês",
  "hound ibizan": "Podengo Ibicenco",
  "hound plott": "Plott Hound",
  "hound walker": "Treeing Walker Coonhound",
  husky: "Husky Siberiano",
  keeshond: "Keeshond",
  kelpie: "Kelpie Australiano",
  komondor: "Komondor",
  kuvasz: "Kuvasz",
  labradoodle: "Labradoodle",
  labrador: "Labrador Retriever",
  leonberger: "Leonberger",
  lhasa: "Lhasa Apso",
  malamute: "Malamute-do-Alasca",
  malinois: "Pastor Belga Malinois",
  maltese: "Maltês",
  mastiff: "Mastiff",
  "mastiff bull": "Bullmastiff",
  "mastiff english": "Mastiff Inglês",
  "mastiff tibetan": "Mastiff Tibetano",
  mexicanhairless: "Pelado Mexicano (Xolo)",
  mix: "Vira-lata (SRD)",
  mountain: "Cão da Montanha",
  "mountain bernese": "Boiadeiro Bernês",
  "mountain swiss": "Grande Boiadeiro Suíço",
  newfoundland: "Terra-Nova",
  otterhound: "Otterhound",
  ovcharka: "Pastor do Cáucaso",
  "ovcharka caucasian": "Pastor do Cáucaso",
  papillon: "Papillon",
  pekinese: "Pequinês",
  pembroke: "Welsh Corgi Pembroke",
  pinscher: "Pinscher",
  "pinscher miniature": "Pinscher Miniatura",
  pitbull: "Pit Bull",
  pointer: "Pointer",
  "pointer german": "Braco Alemão",
  "pointer germanlonghair": "Braco Alemão de Pelo Longo",
  pomeranian: "Spitz Alemão (Lulu da Pomerânia)",
  poodle: "Poodle",
  "poodle medium": "Poodle Médio",
  "poodle miniature": "Poodle Miniatura",
  "poodle standard": "Poodle Gigante",
  "poodle toy": "Poodle Toy",
  pug: "Pug",
  puggle: "Puggle",
  pyrenees: "Cão de Montanha dos Pirenéus",
  redbone: "Redbone Coonhound",
  retriever: "Retriever",
  "retriever chesapeake": "Chesapeake Bay Retriever",
  "retriever curly": "Curly-Coated Retriever",
  "retriever flatcoated": "Flat-Coated Retriever",
  "retriever golden": "Golden Retriever",
  ridgeback: "Rhodesian Ridgeback",
  "ridgeback rhodesian": "Rhodesian Ridgeback",
  rottweiler: "Rottweiler",
  saluki: "Saluki",
  samoyed: "Samoieda",
  schipperke: "Schipperke",
  schnauzer: "Schnauzer",
  "schnauzer giant": "Schnauzer Gigante",
  "schnauzer miniature": "Schnauzer Miniatura",
  segugio: "Segugio Italiano",
  "segugio italian": "Segugio Italiano",
  setter: "Setter",
  "setter english": "Setter Inglês",
  "setter gordon": "Setter Gordon",
  "setter irish": "Setter Irlandês",
  sharpei: "Shar-Pei",
  sheepdog: "Sheepdog",
  "sheepdog english": "Old English Sheepdog",
  "sheepdog shetland": "Pastor de Shetland",
  shiba: "Shiba Inu",
  shihtzu: "Shih-Tzu",
  spaniel: "Spaniel",
  "spaniel blenheim": "Cavalier King Charles Spaniel",
  "spaniel brittany": "Spaniel Bretão",
  "spaniel cocker": "Cocker Spaniel",
  "spaniel irish": "Spaniel d'Água Irlandês",
  "spaniel japanese": "Spaniel Japonês",
  "spaniel sussex": "Sussex Spaniel",
  "spaniel welsh": "Springer Spaniel Galês",
  spitz: "Spitz",
  "spitz japanese": "Spitz Japonês",
  springer: "Springer Spaniel",
  "springer english": "Springer Spaniel Inglês",
  stbernard: "São Bernardo",
  terrier: "Terrier",
  "terrier american": "American Staffordshire Terrier",
  "terrier australian": "Terrier Australiano",
  "terrier bedlington": "Bedlington Terrier",
  "terrier border": "Border Terrier",
  "terrier cairn": "Cairn Terrier",
  "terrier dandie": "Dandie Dinmont Terrier",
  "terrier fox": "Fox Terrier",
  "terrier irish": "Terrier Irlandês",
  "terrier kerryblue": "Kerry Blue Terrier",
  "terrier lakeland": "Lakeland Terrier",
  "terrier norfolk": "Norfolk Terrier",
  "terrier norwich": "Norwich Terrier",
  "terrier patterdale": "Patterdale Terrier",
  "terrier russell": "Jack Russell Terrier",
  "terrier scottish": "Terrier Escocês",
  "terrier sealyham": "Sealyham Terrier",
  "terrier silky": "Silky Terrier",
  "terrier tibetan": "Terrier Tibetano",
  "terrier toy": "Toy Fox Terrier",
  "terrier welsh": "Welsh Terrier",
  "terrier westhighland": "West Highland White Terrier",
  "terrier wheaten": "Soft Coated Wheaten Terrier",
  "terrier yorkshire": "Yorkshire Terrier",
  tervuren: "Pastor Belga Tervuren",
  vizsla: "Vizsla",
  waterdog: "Cão d'Água",
  "waterdog spanish": "Cão d'Água Espanhol",
  weimaraner: "Weimaraner",
  whippet: "Whippet",
  wolfhound: "Wolfhound Irlandês",
  "wolfhound irish": "Wolfhound Irlandês"
};

function traduzirRaca(racaIngles) {
  const chave = racaIngles.toLowerCase().trim();
  if (TRADUCAO_RACAS[chave]) {
    return TRADUCAO_RACAS[chave];
  }
  // Caso apareça alguma raça nova na API não mapeada, capitaliza o nome original
  return chave.charAt(0).toUpperCase() + chave.slice(1);
}

const $ = (seletor) => document.querySelector(seletor);

function verificarHTML() {
  const obrigatorios = ["#filtro-raca", "#botao-buscar", "#status", "#lista-caes",
    "#modelo-cartao", "#formulario", "#cao-escolhido", "#nome-adotante", "#confirmacao"];
  const doCartao = [".cartao", ".cartao-foto", ".cartao-nome", ".cartao-raca",
    ".cartao-idade", ".cartao-porte", ".botao-adotar"];

  for (const seletor of obrigatorios) {
    if (!$(seletor)) console.warn(`Elemento ${seletor} não encontrado no HTML.`);
  }

  const modelo = $("#modelo-cartao");
  if (!modelo) return;
  if (!modelo.content) {
    console.warn("#modelo-cartao precisa ser uma tag <template>.");
    return;
  }
  for (const seletor of doCartao) {
    if (!modelo.content.querySelector(seletor)) {
      console.warn(`Elemento ${seletor} não encontrado dentro do <template>.`);
    }
  }
}

function sortearItem(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function sortearIdade() {
  const anos = Math.floor(Math.random() * 10) + 1;
  return anos === 1 ? "1 ano" : `${anos} anos`;
}

function extrairRacaDaUrl(url) {
  const partes = url.split("/breeds/");
  if (partes.length < 2) return "Sem raça definida";
  const racaBruta = partes[1].split("/")[0];
  return traduzirRaca(racaBruta.replace("-", " "));
}

// JS 1: consultar a API e retornar o campo "message"
async function consultar(caminho) {
  const controlador = new AbortController();
  const timeout = setTimeout(() => controlador.abort(), 8000);

  try {
    const resposta = await fetch(API + caminho, { signal: controlador.signal });
    if (!resposta.ok) {
      throw new Error(`Erro na rede (HTTP ${resposta.status})`);
    }
    const dados = await resposta.json();
    if (dados.status !== "success") {
      throw new Error("A API retornou uma resposta inválida.");
    }
    return dados.message;
  } finally {
    clearTimeout(timeout);
  }
}

// JS 2 e JS 3: carregar e preencher o select #filtro-raca traduzido para PT-BR
async function carregarRacas() {
  const select = $("#filtro-raca");
  try {
    const racasObj = await consultar("/breeds/list/all");
    const racas = Object.keys(racasObj);

    // Ordena alfabeticamente pelo nome traduzido em português
    racas.sort((a, b) => traduzirRaca(a).localeCompare(traduzirRaca(b), "pt-BR"));

    for (const raca of racas) {
      const opcao = document.createElement("option");
      opcao.value = raca; // Mantém em inglês para a URL da API funcionar
      opcao.textContent = traduzirRaca(raca); // Exibe em português!
      select.appendChild(opcao);
    }
  } catch (erro) {
    console.error("Erro ao carregar raças:", erro);
    $("#status").textContent = "Não foi possível carregar a lista de raças.";
  }
}

// JS 4: criar um cartão clonando o <template id="modelo-cartao">
function criarCartao(urlFoto) {
  const modelo = $("#modelo-cartao");
  const clone = modelo.content.cloneNode(true);

  const nome = sortearItem(NOMES);
  const raca = extrairRacaDaUrl(urlFoto);
  const idade = sortearIdade();
  const porte = sortearItem(PORTES);

  const img = clone.querySelector(".cartao-foto");
  img.src = urlFoto;
  img.alt = `Foto do cão ${nome}, da raça ${raca}`;

  clone.querySelector(".cartao-nome").textContent = nome;
  clone.querySelector(".cartao-raca").textContent = raca;
  clone.querySelector(".cartao-idade").textContent = `Idade: ${idade}`;
  clone.querySelector(".cartao-porte").textContent = `Porte: ${porte}`;

  const botaoAdotar = clone.querySelector(".botao-adotar");
  botaoAdotar.addEventListener("click", () => {
    const campoCao = $("#cao-escolhido");
    campoCao.value = `${nome} (${raca})`;
    
    $("#secao-adocao").scrollIntoView({ behavior: "smooth" });
    $("#nome-adotante").focus();
  });

  return clone;
}

// JS 5: buscar os 6 cães da API, exibir na tela e tratar erros
async function buscarCaes() {
  const botao = $("#botao-buscar");
  const status = $("#status");
  const lista = $("#lista-caes");
  const racaSelecionada = $("#filtro-raca").value;

  botao.disabled = true;
  status.textContent = "Buscando amiguinhos...";
  lista.innerHTML = "";

  const caminho = racaSelecionada
    ? `/breed/${racaSelecionada}/images/random/${QUANTIDADE}`
    : `/breeds/image/random/${QUANTIDADE}`;

  try {
    const fotos = await consultar(caminho);

    for (const urlFoto of fotos) {
      const cartao = criarCartao(urlFoto);
      lista.appendChild(cartao);
    }

    status.textContent = "";
  } catch (erro) {
    console.error("Erro ao buscar cães:", erro);
    if (erro.name === "AbortError") {
      status.textContent = "A conexão demorou muito (tempo limite de 8s). Tente novamente.";
    } else {
      status.textContent = "Ops! Falha ao buscar os cães da API. Verifique sua rede.";
    }
  } finally {
    botao.disabled = false;
  }
}

// JS 6: configurar o envio do formulário de adoção sem recarregar a página
function configurarFormulario() {
  const formulario = $("#formulario");
  const confirmacao = $("#confirmacao");
  let temporizadorMensagem;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    clearTimeout(temporizadorMensagem);

    const cao = $("#cao-escolhido").value;
    const adotante = $("#nome-adotante").value.trim();

    if (!cao) {
      confirmacao.textContent = "Por favor, escolha um cão na vitrine acima antes de enviar!";
      temporizadorMensagem = setTimeout(() => {
        confirmacao.textContent = "";
      }, 3000);
      return;
    }

    confirmacao.textContent = `🐾 Pedido enviado com sucesso, ${adotante}! Entraremos em contato em breve sobre a adoção de ${cao}.`;
    formulario.reset();

    // Limpa a mensagem automaticamente após 3 segundos (3000 ms)
    temporizadorMensagem = setTimeout(() => {
      confirmacao.textContent = "";
    }, 3000);
  });
}

// Inicialização única da página principal (só roda se estiver no index.html)
document.addEventListener("DOMContentLoaded", async () => {
  if (!$("#lista-caes")) return; // Evita avisos quando script.js for usado no racas.html

  verificarHTML();
  await carregarRacas();

  // Se veio da página de raças com ?raca=...
  const parametros = new URLSearchParams(window.location.search);
  const racaUrl = parametros.get("raca");
  if (racaUrl) {
    const select = $("#filtro-raca");
    if (select && select.querySelector(`option[value="${racaUrl}"]`)) {
      select.value = racaUrl;
    }
  }

  await buscarCaes();
  configurarFormulario();

  $("#botao-buscar").addEventListener("click", buscarCaes);
});