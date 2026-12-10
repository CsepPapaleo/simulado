// ==================== DATA ====================
const TRACKS = {
  javascript: {
    label: 'JavaScript',
    short: 'JS',
    fileLabel: 'JavaScript',
    editorPlaceholder: '// Escreva sua solução aqui',
    commentPrefix: '//',
  },
  python: {
    label: 'Python',
    short: 'Py',
    fileLabel: 'Python',
    editorPlaceholder: '# Escreva sua solução aqui',
    commentPrefix: '#',
  },
  figma: {
    label: 'Figma',
    short: 'Fig',
    fileLabel: 'Figma',
    editorPlaceholder: '',
    commentPrefix: '',
  }
};

const CHALLENGES_BY_LANG = {
  javascript: [
    // BLOCO 1
    {
      id: '1.1', block: 1,
      blockTitle: 'Recepção e Validação na Portaria',
      blockLevel: 'Iniciante',
      blockScenario: 'O fluxo de caminhões e funcionários na entrada do Centro de Distribuição está intenso. A equipe precisa de ferramentas rápidas para filtrar acessos indevidos e evitar acidentes de peso na esteira.',
      blockFocus: 'Manipulação de strings, validação de dados de entrada e condicionais.',
      time: '10 min',
      title: 'Crachá de Acesso',
      description: 'Crie uma função em JavaScript chamada validarCracha(id) que receba uma string de identificação. A função deve retornar true se o código cumprir duas condições: ter exatamente 6 caracteres e começar com a letra maiúscula "A". Caso contrário, retorne false.',
      signature: 'function validarCracha(id) {\n  // sua solução\n}',
      example: 'validarCracha("A12345"); // true\nvalidarCracha("B12345"); // false (não começa com A)\nvalidarCracha("A123");   // false (tamanho incorreto)',
      starterCode: `function validarCracha(id) {\n  // sua solução aqui\n}`,
      fnName: 'validarCracha',
      tests: [
        { name: 'Retorna true para "A12345" (6 chars, começa com A)', run: (fn) => fn("A12345") === true },
        { name: 'Retorna false para "B12345" (não começa com A)', run: (fn) => fn("B12345") === false },
        { name: 'Retorna false para "A123" (tamanho incorreto)', run: (fn) => fn("A123") === false },
        { name: 'Retorna false para "A123456" (7 caracteres)', run: (fn) => fn("A123456") === false },
        { name: 'Retorna true para "ABCDEF"', run: (fn) => fn("ABCDEF") === true },
        { name: 'Retorna false para string vazia', run: (fn) => fn("") === false },
        { name: 'Retorna false para "a12345" (A minúsculo)', run: (fn) => fn("a12345") === false },
      ]
    },
    {
      id: '1.2', block: 1,
      blockTitle: 'Recepção e Validação na Portaria',
      blockLevel: 'Iniciante',
      blockScenario: 'O fluxo de caminhões e funcionários na entrada do Centro de Distribuição está intenso. A equipe precisa de ferramentas rápidas para filtrar acessos indevidos e evitar acidentes de peso na esteira.',
      blockFocus: 'Manipulação de strings, validação de dados de entrada e condicionais.',
      time: '15 min',
      title: 'Identificação de Lote',
      description: 'Crie uma função chamada extrairNumeroLote(codigo) que receba uma string no formato "LT-999" (onde 999 representa números de tamanho variável). A função deve validar se o prefixo é exatamente "LT-" e, se for, retornar apenas a parte numérica convertida para o tipo number. Se o formato for inválido, retorne null.',
      signature: 'function extrairNumeroLote(codigo) {\n  // sua solução\n}',
      example: 'extrairNumeroLote("LT-458"); // 458 (tipo number)\nextrairNumeroLote("CX-100"); // null (prefixo incorreto)',
      starterCode: `function extrairNumeroLote(codigo) {\n  // sua solução aqui\n}`,
      fnName: 'extrairNumeroLote',
      tests: [
        { name: 'Retorna 458 para "LT-458"', run: (fn) => fn("LT-458") === 458 },
        { name: 'Retorna null para "CX-100" (prefixo incorreto)', run: (fn) => fn("CX-100") === null },
        { name: 'Retorna 1 para "LT-1" (tamanho variável)', run: (fn) => fn("LT-1") === 1 },
        { name: 'Retorna 99999 para "LT-99999"', run: (fn) => fn("LT-99999") === 99999 },
        { name: 'Retorna null para "LT-ABC" (parte numérica inválida)', run: (fn) => fn("LT-ABC") === null },
        { name: 'Retorna null para string vazia', run: (fn) => fn("") === null },
        { name: 'Retorna um number (não string) quando válido', run: (fn) => typeof fn("LT-42") === 'number' && fn("LT-42") === 42 },
      ]
    },
    {
      id: '1.3', block: 1,
      blockTitle: 'Recepção e Validação na Portaria',
      blockLevel: 'Iniciante',
      blockScenario: 'O fluxo de caminhões e funcionários na entrada do Centro de Distribuição está intenso. A equipe precisa de ferramentas rápidas para filtrar acessos indevidos e evitar acidentes de peso na esteira.',
      blockFocus: 'Manipulação de strings, validação de dados de entrada e condicionais.',
      time: '20 min',
      title: 'Conferência de Peso Máximo',
      description: 'Crie uma função chamada verificarCargaEsteira(pesos) que receba um array de números representando o peso de caixas individuais (ex: [12, 15, 25]). A esteira automática suporta um limite estrito de 50 kg no total. A função deve retornar um objeto contendo o pesoTotal somado e um booleano excedido (true se ultrapassar 50, e false caso contrário).',
      signature: 'function verificarCargaEsteira(pesos) {\n  // sua solução\n}',
      example: 'verificarCargaEsteira([15, 20, 10]); // { pesoTotal: 45, excedido: false }\nverificarCargaEsteira([30, 25]);     // { pesoTotal: 55, excedido: true }',
      starterCode: `function verificarCargaEsteira(pesos) {\n  // sua solução aqui\n}`,
      fnName: 'verificarCargaEsteira',
      tests: [
        { name: 'Retorna { pesoTotal: 45, excedido: false } para [15, 20, 10]', run: (fn) => { const r = fn([15,20,10]); return r && r.pesoTotal === 45 && r.excedido === false; } },
        { name: 'Retorna { pesoTotal: 55, excedido: true } para [30, 25]', run: (fn) => { const r = fn([30,25]); return r && r.pesoTotal === 55 && r.excedido === true; } },
        { name: 'Limite exato (50) não excede', run: (fn) => { const r = fn([20, 20, 10]); return r && r.pesoTotal === 50 && r.excedido === false; } },
        { name: 'Acima do limite (51) excede', run: (fn) => { const r = fn([20, 20, 11]); return r && r.pesoTotal === 51 && r.excedido === true; } },
        { name: 'Array vazio retorna pesoTotal 0 e excedido false', run: (fn) => { const r = fn([]); return r && r.pesoTotal === 0 && r.excedido === false; } },
        { name: 'Retorna objeto com as propriedades pesoTotal e excedido', run: (fn) => { const r = fn([1]); return r && Object.prototype.hasOwnProperty.call(r,'pesoTotal') && Object.prototype.hasOwnProperty.call(r,'excedido'); } },
      ]
    },
    // BLOCO 2
    {
      id: '2.1', block: 2,
      blockTitle: 'Organização de Prateleiras e Estoque Mínimo',
      blockLevel: 'Intermediário - Parte 1',
      blockScenario: 'Com os itens já dentro do almoxarifado, a equipe de inventário precisa auditar as prateleiras para garantir que nenhum setor fique desabastecido e que a ocupação do armazém seja mapeada corretamente.',
      blockFocus: 'Manipulação de arrays de objetos, métodos de filtragem (filter) e cálculos estatísticos simples.',
      time: '10 min',
      title: 'Busca por Setor',
      description: 'Crie uma função chamada filtrarPorSetor(produtos, setorAlvo) que receba um array de objetos de produtos (cada um com { id, nome, setor }) e uma string com o setor desejado. A função deve retornar um novo array contendo apenas os produtos que pertencem àquele setor.',
      signature: 'function filtrarPorSetor(produtos, setorAlvo) {\n  // sua solução\n}',
      example: `const lista = [\n  { id: 1, nome: "Parafuso", setor: "Setor-A" },\n  { id: 2, nome: "Martelo", setor: "Setor-B" }\n];\nfiltrarPorSetor(lista, "Setor-B"); // [{ id: 2, nome: "Martelo", setor: "Setor-B" }]`,
      starterCode: `function filtrarPorSetor(produtos, setorAlvo) {\n  // sua solução aqui\n}`,
      fnName: 'filtrarPorSetor',
      tests: [
        { name: 'Retorna apenas produtos do setor informado (exemplo)', run: (fn) => { const lista=[{id:1,nome:"Parafuso",setor:"Setor-A"},{id:2,nome:"Martelo",setor:"Setor-B"}]; const r=fn(lista,"Setor-B"); return Array.isArray(r) && r.length===1 && r[0].id===2 && r[0].nome==="Martelo"; } },
        { name: 'Funciona com outro setor alvo (Setor-A)', run: (fn) => { const lista=[{id:1,nome:"Parafuso",setor:"Setor-A"},{id:2,nome:"Martelo",setor:"Setor-B"}]; const r=fn(lista,"Setor-A"); return Array.isArray(r) && r.length===1 && r[0].id===1; } },
        { name: 'Retorna array vazio quando não há produtos do setor', run: (fn) => { const r=fn([{id:1,nome:"X",setor:"Setor-A"}],"Setor-C"); return Array.isArray(r) && r.length===0; } },
        { name: 'Retorna array vazio para lista vazia', run: (fn) => { const r=fn([],"Setor-A"); return Array.isArray(r) && r.length===0; } },
        { name: 'Não modifica o array original', run: (fn) => { const p=[{id:1,nome:"A",setor:"Setor-B"}]; const copy=JSON.stringify(p); fn(p,"Setor-B"); return JSON.stringify(p)===copy; } },
      ]
    },
    {
      id: '2.2', block: 2,
      blockTitle: 'Organização de Prateleiras e Estoque Mínimo',
      blockLevel: 'Intermediário - Parte 1',
      blockScenario: 'Com os itens já dentro do almoxarifado, a equipe de inventário precisa auditar as prateleiras para garantir que nenhum setor fique desabastecido e que a ocupação do armazém seja mapeada corretamente.',
      blockFocus: 'Manipulação de arrays de objetos, métodos de filtragem (filter) e cálculos estatísticos simples.',
      time: '15 min',
      title: 'Alerta de Ruptura (Estoque Crítico)',
      description: 'Crie uma função chamada identificarRupturas(inventario) que receba um array de objetos de produtos, onde cada um possui { nome, qtdAtual, qtdMinima }. A função deve retornar um array contendo apenas os nomes dos produtos cuja quantidade atual seja estritamente menor que a quantidade mínima de segurança (qtdAtual < qtdMinima).',
      signature: 'function identificarRupturas(inventario) {\n  // sua solução\n}',
      example: `const estoque = [\n  { nome: "Papel A4", qtdAtual: 10, qtdMinima: 15 },\n  { nome: "Caneta", qtdAtual: 50, qtdMinima: 20 }\n];\nidentificarRupturas(estoque); // ["Papel A4"]`,
      starterCode: `function identificarRupturas(inventario) {\n  // sua solução aqui\n}`,
      fnName: 'identificarRupturas',
      tests: [
        { name: 'Retorna ["Papel A4"] para o exemplo', run: (fn) => { const r=fn([{nome:"Papel A4",qtdAtual:10,qtdMinima:15},{nome:"Caneta",qtdAtual:50,qtdMinima:20}]); return JSON.stringify(r)===JSON.stringify(["Papel A4"]); } },
        { name: 'Não inclui produto quando qtdAtual == qtdMinima', run: (fn) => { const r=fn([{nome:"Óculos",qtdAtual:10,qtdMinima:10}]); return Array.isArray(r) && r.length===0; } },
        { name: 'Retorna array vazio quando nenhum precisa repor', run: (fn) => { const r=fn([{nome:"A",qtdAtual:10,qtdMinima:5}]); return Array.isArray(r) && r.length===0; } },
        { name: 'Retorna array vazio para lista vazia', run: (fn) => { const r=fn([]); return Array.isArray(r) && r.length===0; } },
        { name: 'Retorna apenas os nomes (strings)', run: (fn) => { const r=fn([{nome:"Luva",qtdAtual:1,qtdMinima:5}]); return r.length===1 && r[0]==="Luva" && typeof r[0]==='string'; } },
      ]
    },
    {
      id: '2.3', block: 2,
      blockTitle: 'Organização de Prateleiras e Estoque Mínimo',
      blockLevel: 'Intermediário - Parte 1',
      blockScenario: 'Com os itens já dentro do almoxarifado, a equipe de inventário precisa auditar as prateleiras para garantir que nenhum setor fique desabastecido e que a ocupação do armazém seja mapeada corretamente.',
      blockFocus: 'Manipulação de arrays de objetos, métodos de filtragem (filter) e cálculos estatísticos simples.',
      time: '20 min',
      title: 'Mapeamento de Ocupação de Corredor',
      description: 'Crie uma função chamada analisarOcupacao(prateleiras) que receba um array numérico contendo a quantidade de caixas em cada prateleira de um corredor. A função deve retornar um objeto com duas propriedades: mediaOcupacao (a média aritmética simples dos valores) e indiceMaisCheia (o índice numérico da prateleira que possui o maior valor).',
      signature: 'function analisarOcupacao(prateleiras) {\n  // sua solução\n}',
      example: `analisarOcupacao([10, 40, 20, 30]); \n// { mediaOcupacao: 25, indiceMaisCheia: 1 } (pois 40 está no índice 1)`,
      starterCode: `function analisarOcupacao(prateleiras) {\n  // sua solução aqui\n}`,
      fnName: 'analisarOcupacao',
      tests: [
        { name: 'Retorna mediaOcupacao 25 e indiceMaisCheia 1 para [10, 40, 20, 30]', run: (fn) => { const r=fn([10,40,20,30]); return r && r.mediaOcupacao===25 && r.indiceMaisCheia===1; } },
        { name: 'Funciona com valores iguais (retorna primeiro índice)', run: (fn) => { const r=fn([10,10,10,10]); return r && r.mediaOcupacao===10 && r.indiceMaisCheia===0; } },
        { name: 'Identifica a última prateleira quando ela é a maior', run: (fn) => { const r=fn([1,2,3,100]); return r && r.mediaOcupacao===26.5 && r.indiceMaisCheia===3; } },
        { name: 'Funciona com zeros e um valor maior', run: (fn) => { const r=fn([0,0,5,0,0]); return r && r.mediaOcupacao===1 && r.indiceMaisCheia===2; } },
        { name: 'Retorna objeto com as propriedades mediaOcupacao e indiceMaisCheia', run: (fn) => { const r=fn([1,2,3]); return r && Object.prototype.hasOwnProperty.call(r,'mediaOcupacao') && Object.prototype.hasOwnProperty.call(r,'indiceMaisCheia'); } },
      ]
    },
    // BLOCO 3
    {
      id: '3.1', block: 3,
      blockTitle: 'Ciclo de Compras e Orçamentos',
      blockLevel: 'Intermediário - Parte 2',
      blockScenario: 'O estoque crítico gerou alertas, e o departamento de suprimentos precisa fazer pedidos de reposição com rapidez, aplicando regras de frete e encontrando as melhores ofertas do mercado.',
      blockFocus: 'Funções matemáticas aplicadas a finanças, busca em coleções e reduções de arrays (reduce).',
      time: '10 min',
      title: 'Cálculo de Frete Proporcional',
      description: 'Crie uma função chamada calcularValorFinal(valorCompra) que receba o valor monetário total de uma compra de insumos. Aplique uma taxa de frete de 5% sobre o valor. Porém, se o valor da compra for superior a R$ 1000,00, o frete é gratuito (0%). Retorne o valor final (compra + frete) arredondado para 2 casas decimais.',
      signature: 'function calcularValorFinal(valorCompra) {\n  // sua solução\n}',
      example: `calcularValorFinal(500);  // 525 (500 + 25 de frete)\ncalcularValorFinal(1200); // 1200 (frete grátis)`,
      starterCode: `function calcularValorFinal(valorCompra) {\n  // sua solução aqui\n}`,
      fnName: 'calcularValorFinal',
      tests: [
        { name: '500 com 5% de frete = 525', run: (fn) => fn(500) === 525 },
        { name: '1200 tem frete grátis = 1200', run: (fn) => fn(1200) === 1200 },
        { name: '1000 com 5% de frete = 1050 (limite não é superior)', run: (fn) => fn(1000) === 1050 },
        { name: '1000.01 tem frete grátis = 1000.01', run: (fn) => Math.abs(fn(1000.01) - 1000.01) < 0.001 },
        { name: '0 retorna 0', run: (fn) => fn(0) === 0 },
        { name: 'Arredonda para 2 casas decimais (99.99 -> 104.99)', run: (fn) => Math.abs(fn(99.99) - 104.99) < 0.001 },
      ]
    },
    {
      id: '3.2', block: 3,
      blockTitle: 'Ciclo de Compras e Orçamentos',
      blockLevel: 'Intermediário - Parte 2',
      blockScenario: 'O estoque crítico gerou alertas, e o departamento de suprimentos precisa fazer pedidos de reposição com rapidez, aplicando regras de frete e encontrando as melhores ofertas do mercado.',
      blockFocus: 'Funções matemáticas aplicadas a finanças, busca em coleções e reduções de arrays (reduce).',
      time: '15 min',
      title: 'Cotação de Fornecedores',
      description: 'Crie uma função chamada encontrarMelhorPreco(catalogo, nomeInsumo) que receba um array de objetos de catalogo { fornecedor, item, preco } e o nome de um insumo específico. A função deve procurar todas as ofertas daquele insumo específico e retornar o objeto completo do fornecedor que oferece o menor preço. Se não houver ofertas para o insumo, retorne null.',
      signature: 'function encontrarMelhorPreco(catalogo, nomeInsumo) {\n  // sua solução\n}',
      example: `const catalogo = [\n  { fornecedor: "Fornecedor A", item: "Luva", preco: 12.50 },\n  { fornecedor: "Fornecedor B", item: "Luva", preco: 10.00 }\n];\nencontrarMelhorPreco(catalogo, "Luva"); \n// { fornecedor: "Fornecedor B", item: "Luva", preco: 10.00 }`,
      starterCode: `function encontrarMelhorPreco(catalogo, nomeInsumo) {\n  // sua solução aqui\n}`,
      fnName: 'encontrarMelhorPreco',
      tests: [
        { name: 'Retorna o fornecedor B para "Luva" no exemplo', run: (fn) => { const catalogo=[{fornecedor:"Fornecedor A",item:"Luva",preco:12.50},{fornecedor:"Fornecedor B",item:"Luva",preco:10.00}]; const r=fn(catalogo,"Luva"); return r && r.fornecedor==="Fornecedor B" && r.preco===10.00; } },
        { name: 'Ignora itens diferentes do insumo procurado', run: (fn) => { const catalogo=[{fornecedor:"A",item:"Capacete",preco:5},{fornecedor:"B",item:"Luva",preco:30},{fornecedor:"C",item:"Luva",preco:20}]; const r=fn(catalogo,"Luva"); return r && r.fornecedor==="C" && r.preco===20; } },
        { name: 'Retorna null quando o insumo não existe', run: (fn) => { const r=fn([{fornecedor:"A",item:"Luva",preco:10}],"Capacete"); return r===null; } },
        { name: 'Retorna null para catálogo vazio', run: (fn) => fn([], "Luva") === null },
        { name: 'Em empate, retorna o primeiro encontrado', run: (fn) => { const r=fn([{fornecedor:"A",item:"Luva",preco:10},{fornecedor:"B",item:"Luva",preco:10}],"Luva"); return r && r.fornecedor==="A"; } },
      ]
    },
    {
      id: '3.3', block: 3,
      blockTitle: 'Ciclo de Compras e Orçamentos',
      blockLevel: 'Intermediário - Parte 2',
      blockScenario: 'O estoque crítico gerou alertas, e o departamento de suprimentos precisa fazer pedidos de reposição com rapidez, aplicando regras de frete e encontrando as melhores ofertas do mercado.',
      blockFocus: 'Funções matemáticas aplicadas a finanças, busca em coleções e reduções de arrays (reduce).',
      time: '20 min',
      title: 'Consolidador de Carrinho de Compras',
      description: 'Crie uma função chamada calcularTotalPedido(itensPedido) que receba um array de objetos contendo { produto, quantidade, precoUnitario }. Utilizando obrigatoriamente o método .reduce(), calcule e retorne o valor financeiro total geral da aquisição de todos os itens combinados (quantidade * precoUnitario).',
      signature: 'function calcularTotalPedido(itensPedido) {\n  // sua solução\n}',
      example: `const pedido = [\n  { produto: "Caixa", quantidade: 2, precoUnitario: 50 },\n  { produto: "Fita", quantidade: 3, precoUnitario: 10 }\n];\ncalcularTotalPedido(pedido); // 130 (100 + 30)`,
      starterCode: `function calcularTotalPedido(itensPedido) {\n  // sua solução aqui\n}`,
      fnName: 'calcularTotalPedido',
      tests: [
        { name: 'Retorna 130 para o exemplo (2*50 + 3*10)', run: (fn) => fn([{produto:"Caixa",quantidade:2,precoUnitario:50},{produto:"Fita",quantidade:3,precoUnitario:10}]) === 130 },
        { name: 'Retorna 0 para carrinho vazio', run: (fn) => fn([]) === 0 },
        { name: 'Funciona com um único item', run: (fn) => fn([{produto:"X",quantidade:3,precoUnitario:10}]) === 30 },
        { name: 'Funciona com valores decimais', run: (fn) => Math.abs(fn([{produto:"A",quantidade:2,precoUnitario:10.5},{produto:"B",quantidade:1,precoUnitario:5.25}]) - 26.25) < 0.001 },
        { name: 'Usa quantidade corretamente (não soma só preços)', run: (fn) => fn([{produto:"A",quantidade:4,precoUnitario:25}]) === 100 },
        { name: 'Usa o método .reduce() na implementação', run: (fn) => /\.reduce\s*\(/.test(fn.toString()), sourceCheck: true },
      ]
    },
    // BLOCO 4
    {
      id: '4.1', block: 4,
      blockTitle: 'Rastreamento de Pedidos e Logística de Expedição',
      blockLevel: 'Avançado',
      blockScenario: 'Os insumos chegaram, foram armazenados e agora os pedidos finais precisam ser despachados para os clientes ou setores solicitantes. É hora de filtrar o que está pendente, auditar atrasos e montar a fila inteligente.',
      blockFocus: 'Lógica de filtragem avançada, tratamento de prazos e algoritmos de ordenação customizados (sort).',
      time: '10 min',
      title: 'Filtro de Pedidos Pendentes',
      description: 'Crie uma função chamada filtrarPendentes(pedidos) que receba um array de objetos com { id, status }. A função deve retornar apenas os pedidos cujo status não seja "Entregue" e não seja "Cancelado".',
      signature: 'function filtrarPendentes(pedidos) {\n  // sua solução\n}',
      example: `const lista = [\n  { id: 1, status: "Entregue" },\n  { id: 2, status: "Em Trânsito" },\n  { id: 3, status: "Pendente" }\n];\nfiltrarPendentes(lista); // [{ id: 2, status: "Em Trânsito" }, { id: 3, status: "Pendente" }]`,
      starterCode: `function filtrarPendentes(pedidos) {\n  // sua solução aqui\n}`,
      fnName: 'filtrarPendentes',
      tests: [
        { name: 'Retorna pedidos 2 e 3 do exemplo', run: (fn) => { const r=fn([{id:1,status:"Entregue"},{id:2,status:"Em Trânsito"},{id:3,status:"Pendente"}]); return Array.isArray(r) && r.length===2 && r[0].id===2 && r[1].id===3; } },
        { name: 'Remove "Entregue" e "Cancelado"', run: (fn) => { const r=fn([{id:1,status:"Entregue"},{id:2,status:"Cancelado"},{id:3,status:"Aguardando"}]); return Array.isArray(r) && r.length===1 && r[0].id===3; } },
        { name: 'Retorna array vazio quando todos estão Entregue/Cancelado', run: (fn) => { const r=fn([{id:1,status:"Entregue"},{id:2,status:"Cancelado"}]); return Array.isArray(r) && r.length===0; } },
        { name: 'Retorna array vazio para lista vazia', run: (fn) => { const r=fn([]); return Array.isArray(r) && r.length===0; } },
      ]
    },
    {
      id: '4.2', block: 4,
      blockTitle: 'Rastreamento de Pedidos e Logística de Expedição',
      blockLevel: 'Avançado',
      blockScenario: 'Os insumos chegaram, foram armazenados e agora os pedidos finais precisam ser despachados para os clientes ou setores solicitantes. É hora de filtrar o que está pendente, auditar atrasos e montar a fila inteligente.',
      blockFocus: 'Lógica de filtragem avançada, tratamento de prazos e algoritmos de ordenação customizados (sort).',
      time: '15 min',
      title: 'Auditoria de Prazos (SLA)',
      description: 'Crie uma função chamada auditarAtrasos(pedidos, limiteDias) que receba um array de objetos com { id, diasAtraso } e um número inteiro representando o limite tolerável de dias. A função deve retornar um array contendo apenas os IDs dos pedidos que possuem dias de atraso estritamente maiores que o limite estipulado.',
      signature: 'function auditarAtrasos(pedidos, limiteDias) {\n  // sua solução\n}',
      example: `const pedidos = [\n  { id: 101, diasAtraso: 1 },\n  { id: 102, diasAtraso: 5 },\n  { id: 103, diasAtraso: 4 }\n];\nauditarAtrasos(pedidos, 3); // [102, 103]`,
      starterCode: `function auditarAtrasos(pedidos, limiteDias) {\n  // sua solução aqui\n}`,
      fnName: 'auditarAtrasos',
      tests: [
        { name: 'Retorna [102, 103] para o exemplo (limite 3)', run: (fn) => { const r=fn([{id:101,diasAtraso:1},{id:102,diasAtraso:5},{id:103,diasAtraso:4}],3); return JSON.stringify(r)===JSON.stringify([102,103]); } },
        { name: 'Não inclui pedidos com atraso exatamente igual ao limite', run: (fn) => { const r=fn([{id:1,diasAtraso:3}],3); return Array.isArray(r) && r.length===0; } },
        { name: 'Respeita outro limite (limite 5)', run: (fn) => { const r=fn([{id:1,diasAtraso:5},{id:2,diasAtraso:6},{id:3,diasAtraso:2}],5); return JSON.stringify(r)===JSON.stringify([2]); } },
        { name: 'Retorna array vazio para lista vazia', run: (fn) => { const r=fn([],3); return Array.isArray(r) && r.length===0; } },
        { name: 'Retorna apenas os IDs (números)', run: (fn) => { const r=fn([{id:99,diasAtraso:7}],2); return r.length===1 && r[0]===99; } },
      ]
    },
    {
      id: '4.3', block: 4,
      blockTitle: 'Rastreamento de Pedidos e Logística de Expedição',
      blockLevel: 'Avançado',
      blockScenario: 'Os insumos chegaram, foram armazenados e agora os pedidos finais precisam ser despachados para os clientes ou setores solicitantes. É hora de filtrar o que está pendente, auditar atrasos e montar a fila inteligente.',
      blockFocus: 'Lógica de filtragem avançada, tratamento de prazos e algoritmos de ordenação customizados (sort).',
      time: '20 min',
      title: 'Fila de Prioridade de Expedição',
      description: 'Crie uma função chamada ordenarFilaExpedicao(pedidos) que receba um array de objetos com { id, prioridade }, onde a prioridade varia de 1 (baixa) a 3 (alta). Ordene o array de forma decrescente pela prioridade (prioridade 3 primeiro). Caso dois pedidos tenham exatamente a mesma prioridade, desempate ordenando pelo id em ordem crescente (ID menor primeiro). Retorne o array ordenado.',
      signature: 'function ordenarFilaExpedicao(pedidos) {\n  // sua solução\n}',
      example: `const fila = [\n  { id: 2, prioridade: 2 },\n  { id: 1, prioridade: 3 },\n  { id: 3, prioridade: 3 }\n];\nordenarFilaExpedicao(fila);\n// [{ id: 1, prioridade: 3 }, { id: 3, prioridade: 3 }, { id: 2, prioridade: 2 }]`,
      starterCode: `function ordenarFilaExpedicao(pedidos) {\n  // sua solução aqui\n}`,
      fnName: 'ordenarFilaExpedicao',
      tests: [
        { name: 'Ordena pelo exemplo corretamente', run: (fn) => { const r=fn([{id:2,prioridade:2},{id:1,prioridade:3},{id:3,prioridade:3}]); return JSON.stringify(r)===JSON.stringify([{id:1,prioridade:3},{id:3,prioridade:3},{id:2,prioridade:2}]); } },
        { name: 'Prioridade maior vem antes', run: (fn) => { const r=fn([{id:1,prioridade:1},{id:2,prioridade:3}]); return r[0].id===2 && r[1].id===1; } },
        { name: 'Em empate de prioridade, id menor vem antes', run: (fn) => { const r=fn([{id:10,prioridade:2},{id:2,prioridade:2}]); return r[0].id===2 && r[1].id===10; } },
        { name: 'Retorna array vazio para lista vazia', run: (fn) => { const r=fn([]); return Array.isArray(r) && r.length===0; } },
        { name: 'Funciona com um único item', run: (fn) => { const r=fn([{id:7,prioridade:2}]); return r.length===1 && r[0].id===7; } },
      ]
    },
  ],
  python: []
};
CHALLENGES_BY_LANG.python = [
  // BLOCO 1
  {
    id: '1.1', block: 1,
    blockTitle: 'Recepção e Validação na Portaria',
    blockLevel: 'Iniciante',
    blockScenario: 'O fluxo de caminhões e funcionários na entrada do Centro de Distribuição LogiFlow está intenso. A equipe de portaria precisa de scripts em Python para filtrar acessos indevidos por crachá, decodificar códigos de barras de lotes e evitar sobrecargas de peso nas esteiras automáticas.',
    blockFocus: 'Manipulação de strings, validação de dados de entrada e condicionais.',
    time: '10 min',
    title: 'Crachá de Acesso',
    description: 'Crie uma função em Python chamada validar_cracha(id_cracha) que receba uma string de identificação. A função deve retornar True se o código cumprir duas condições: ter exatamente 6 caracteres e começar com a letra maiúscula "A". Caso contrário, retorne False.',
    signature: 'def validar_cracha(id_cracha):\n    # sua solução',
    example: 'print(validar_cracha("A12345"))  # True\nprint(validar_cracha("B12345"))  # False (não começa com A)\nprint(validar_cracha("A123"))    # False (tamanho incorreto)',
    starterCode: `def validar_cracha(id_cracha):\n    # sua solução aqui\n    pass\n`,
    fnName: 'validar_cracha',
    tests: [
      { name: 'Retorna True para "A12345"', expr: 'validar_cracha("A12345")', expected: true },
      { name: 'Retorna False para "B12345" (não começa com A)', expr: 'validar_cracha("B12345")', expected: false },
      { name: 'Retorna False para "A123" (tamanho incorreto)', expr: 'validar_cracha("A123")', expected: false },
      { name: 'Retorna False para "A123456" (7 caracteres)', expr: 'validar_cracha("A123456")', expected: false },
      { name: 'Retorna True para "ABCDEF"', expr: 'validar_cracha("ABCDEF")', expected: true },
      { name: 'Retorna False para string vazia', expr: 'validar_cracha("")', expected: false },
      { name: 'Retorna False para "a12345" (A minúsculo)', expr: 'validar_cracha("a12345")', expected: false },
    ]
  },
  {
    id: '1.2', block: 1,
    blockTitle: 'Recepção e Validação na Portaria',
    blockLevel: 'Iniciante',
    blockScenario: 'O fluxo de caminhões e funcionários na entrada do Centro de Distribuição LogiFlow está intenso. A equipe de portaria precisa de scripts em Python para filtrar acessos indevidos por crachá, decodificar códigos de barras de lotes e evitar sobrecargas de peso nas esteiras automáticas.',
    blockFocus: 'Manipulação de strings, validação de dados de entrada e condicionais.',
    time: '15 min',
    title: 'Identificação de Lote',
    description: 'Crie uma função chamada extrair_numero_lote(codigo) que receba uma string no formato "LT-999" (onde o número pode ter tamanhos variados). A função deve validar se o prefixo é exatamente "LT-" e, se for, retornar apenas a parte numérica convertida para o tipo int. Se o formato for inválido, retorne None.',
    signature: 'def extrair_numero_lote(codigo):\n    # sua solução',
    example: 'print(extrair_numero_lote("LT-458"))  # 458 (tipo int)\nprint(extrair_numero_lote("CX-100"))  # None (prefixo incorreto)',
    starterCode: `def extrair_numero_lote(codigo):\n    # sua solução aqui\n    pass\n`,
    fnName: 'extrair_numero_lote',
    tests: [
      { name: 'Retorna 458 para "LT-458"', expr: 'extrair_numero_lote("LT-458")', expected: 458 },
      { name: 'Retorna None para "CX-100" (prefixo incorreto)', expr: 'extrair_numero_lote("CX-100")', expected: null },
      { name: 'Retorna 1 para "LT-1" (tamanho variável)', expr: 'extrair_numero_lote("LT-1")', expected: 1 },
      { name: 'Retorna 99999 para "LT-99999"', expr: 'extrair_numero_lote("LT-99999")', expected: 99999 },
      { name: 'Retorna None para "LT-ABC" (parte numérica inválida)', expr: 'extrair_numero_lote("LT-ABC")', expected: null },
      { name: 'Retorna None para string vazia', expr: 'extrair_numero_lote("")', expected: null },
      { name: 'Retorna int (não string) quando válido', expr: 'isinstance(extrair_numero_lote("LT-42"), int) and extrair_numero_lote("LT-42") == 42', expected: true },
    ]
  },
  {
    id: '1.3', block: 1,
    blockTitle: 'Recepção e Validação na Portaria',
    blockLevel: 'Iniciante',
    blockScenario: 'O fluxo de caminhões e funcionários na entrada do Centro de Distribuição LogiFlow está intenso. A equipe de portaria precisa de scripts em Python para filtrar acessos indevidos por crachá, decodificar códigos de barras de lotes e evitar sobrecargas de peso nas esteiras automáticas.',
    blockFocus: 'Manipulação de strings, validação de dados de entrada e condicionais.',
    time: '20 min',
    title: 'Conferência de Peso Máximo',
    description: 'Crie uma função chamada verificar_carga_esteira(pesos) que receba uma lista (list) de números representando o peso de caixas individuais. A esteira automática suporta um limite estrito de 50 kg no total. A função deve retornar um dicionário (dict) contendo a chave "peso_total" com a soma dos pesos e a chave "excedido" com um booleano (True se ultrapassar 50, ou False caso contrário).',
    signature: 'def verificar_carga_esteira(pesos):\n    # sua solução',
    example: 'print(verificar_carga_esteira([15, 20, 10]))  # {"peso_total": 45, "excedido": False}\nprint(verificar_carga_esteira([30, 25]))      # {"peso_total": 55, "excedido": True}',
    starterCode: `def verificar_carga_esteira(pesos):\n    # sua solução aqui\n    pass\n`,
    fnName: 'verificar_carga_esteira',
    tests: [
      { name: 'Retorna {"peso_total": 45, "excedido": False} para [15, 20, 10]', expr: 'verificar_carga_esteira([15, 20, 10])', expected: { peso_total: 45, excedido: false } },
      { name: 'Retorna {"peso_total": 55, "excedido": True} para [30, 25]', expr: 'verificar_carga_esteira([30, 25])', expected: { peso_total: 55, excedido: true } },
      { name: 'Limite exato (50) não excede', expr: 'verificar_carga_esteira([20, 20, 10])', expected: { peso_total: 50, excedido: false } },
      { name: 'Acima do limite (51) excede', expr: 'verificar_carga_esteira([20, 20, 11])', expected: { peso_total: 51, excedido: true } },
      { name: 'Lista vazia retorna peso_total 0 e excedido False', expr: 'verificar_carga_esteira([])', expected: { peso_total: 0, excedido: false } },
      { name: 'Retorna dict com as chaves peso_total e excedido', expr: '("peso_total" in verificar_carga_esteira([1]) and "excedido" in verificar_carga_esteira([1]))', expected: true },
    ]
  },
  // BLOCO 2
  {
    id: '2.1', block: 2,
    blockTitle: 'Organização de Prateleiras e Estoque Mínimo',
    blockLevel: 'Intermediário - Parte 1',
    blockScenario: 'Com os insumos já liberados na portaria, a equipe de inventário precisa auditar as prateleiras para garantir que nenhum setor fique desabastecido e que a ocupação do armazém seja mapeada corretamente utilizando estruturas de dados em Python (listas e dicionários).',
    blockFocus: 'Manipulação de listas de dicionários, list comprehensions e cálculos estatísticos simples.',
    time: '10 min',
    title: 'Busca por Setor',
    description: 'Crie uma função chamada filtrar_por_setor(produtos, setor_alvo) que receba uma lista de dicionários representando produtos (cada um com chaves id, nome e setor) e uma string com o setor desejado. Utilize compreensões de lista (list comprehensions) para retornar uma nova lista contendo apenas os produtos daquele setor.',
    signature: 'def filtrar_por_setor(produtos, setor_alvo):\n    # sua solução',
    example: `lista = [\n    {"id": 1, "nome": "Parafuso", "setor": "Setor-A"},\n    {"id": 2, "nome": "Martelo", "setor": "Setor-B"}\n]\nprint(filtrar_por_setor(lista, "Setor-B")) \n# [{'id': 2, 'nome': 'Martelo', 'setor': 'Setor-B'}]`,
    starterCode: `def filtrar_por_setor(produtos, setor_alvo):\n    # sua solução aqui\n    pass\n`,
    fnName: 'filtrar_por_setor',
    tests: [
      { name: 'Retorna apenas produtos do setor informado (exemplo)', expr: `filtrar_por_setor([{"id": 1, "nome": "Parafuso", "setor": "Setor-A"}, {"id": 2, "nome": "Martelo", "setor": "Setor-B"}], "Setor-B")`, expected: [{ id: 2, nome: "Martelo", setor: "Setor-B" }] },
      { name: 'Funciona com outro setor alvo (Setor-A)', expr: `filtrar_por_setor([{"id": 1, "nome": "Parafuso", "setor": "Setor-A"}, {"id": 2, "nome": "Martelo", "setor": "Setor-B"}], "Setor-A")`, expected: [{ id: 1, nome: "Parafuso", setor: "Setor-A" }] },
      { name: 'Retorna lista vazia quando não há produtos do setor', expr: `filtrar_por_setor([{"id": 1, "nome": "X", "setor": "Setor-A"}], "Setor-C")`, expected: [] },
      { name: 'Retorna lista vazia para lista vazia', expr: `filtrar_por_setor([], "Setor-A")`, expected: [] },
    ]
  },
  {
    id: '2.2', block: 2,
    blockTitle: 'Organização de Prateleiras e Estoque Mínimo',
    blockLevel: 'Intermediário - Parte 1',
    blockScenario: 'Com os insumos já liberados na portaria, a equipe de inventário precisa auditar as prateleiras para garantir que nenhum setor fique desabastecido e que a ocupação do armazém seja mapeada corretamente utilizando estruturas de dados em Python (listas e dicionários).',
    blockFocus: 'Manipulação de listas de dicionários, list comprehensions e cálculos estatísticos simples.',
    time: '15 min',
    title: 'Alerta de Ruptura (Estoque Crítico)',
    description: 'Crie uma função chamada identificar_rupturas(inventario) que receba uma lista de dicionários de produtos, onde cada um possui nome, qtd_atual e qtd_minima. A função deve retornar uma lista contendo apenas os nomes dos produtos cuja quantidade atual seja estritamente menor que a quantidade mínima de segurança (qtd_atual < qtd_minima).',
    signature: 'def identificar_rupturas(inventario):\n    # sua solução',
    example: `estoque = [\n    {"nome": "Papel A4", "qtd_atual": 10, "qtd_minima": 15},\n    {"nome": "Caneta", "qtd_atual": 50, "qtd_minima": 20}\n]\nprint(identificar_rupturas(estoque))  # ['Papel A4']`,
    starterCode: `def identificar_rupturas(inventario):\n    # sua solução aqui\n    pass\n`,
    fnName: 'identificar_rupturas',
    tests: [
      { name: "Retorna ['Papel A4'] para o exemplo", expr: `identificar_rupturas([{"nome": "Papel A4", "qtd_atual": 10, "qtd_minima": 15}, {"nome": "Caneta", "qtd_atual": 50, "qtd_minima": 20}])`, expected: ["Papel A4"] },
      { name: 'Não inclui produto quando qtd_atual == qtd_minima', expr: `identificar_rupturas([{"nome": "Óculos", "qtd_atual": 10, "qtd_minima": 10}])`, expected: [] },
      { name: 'Retorna lista vazia quando nenhum precisa repor', expr: `identificar_rupturas([{"nome": "A", "qtd_atual": 10, "qtd_minima": 5}])`, expected: [] },
      { name: 'Retorna lista vazia para lista vazia', expr: `identificar_rupturas([])`, expected: [] },
      { name: 'Retorna apenas os nomes (strings)', expr: `identificar_rupturas([{"nome": "Luva", "qtd_atual": 1, "qtd_minima": 5}])`, expected: ["Luva"] },
    ]
  },
  {
    id: '2.3', block: 2,
    blockTitle: 'Organização de Prateleiras e Estoque Mínimo',
    blockLevel: 'Intermediário - Parte 1',
    blockScenario: 'Com os insumos já liberados na portaria, a equipe de inventário precisa auditar as prateleiras para garantir que nenhum setor fique desabastecido e que a ocupação do armazém seja mapeada corretamente utilizando estruturas de dados em Python (listas e dicionários).',
    blockFocus: 'Manipulação de listas de dicionários, list comprehensions e cálculos estatísticos simples.',
    time: '20 min',
    title: 'Mapeamento de Ocupação de Corredor',
    description: 'Crie uma função chamada analisar_ocupacao(prateleiras) que receba uma lista de números inteiros contendo a quantidade de caixas em cada prateleira de um corredor. A função deve retornar um dicionário com duas chaves: "media_ocupacao" (a média aritmética simples dos valores) e "indice_mais_cheia" (o índice numérico da prateleira que possui o maior valor).',
    signature: 'def analisar_ocupacao(prateleiras):\n    # sua solução',
    example: `print(analisar_ocupacao([10, 40, 20, 30]))\n# {'media_ocupacao': 25.0, 'indice_mais_cheia': 1}`,
    starterCode: `def analisar_ocupacao(prateleiras):\n    # sua solução aqui\n    pass\n`,
    fnName: 'analisar_ocupacao',
    tests: [
      { name: 'Retorna media_ocupacao 25.0 e indice_mais_cheia 1 para [10, 40, 20, 30]', expr: `analisar_ocupacao([10, 40, 20, 30])`, expected: { media_ocupacao: 25.0, indice_mais_cheia: 1 } },
      { name: 'Funciona com valores iguais (retorna primeiro índice)', expr: `analisar_ocupacao([10, 10, 10, 10])`, expected: { media_ocupacao: 10.0, indice_mais_cheia: 0 } },
      { name: 'Identifica a última prateleira quando ela é a maior', expr: `analisar_ocupacao([1, 2, 3, 100])`, expected: { media_ocupacao: 26.5, indice_mais_cheia: 3 } },
      { name: 'Funciona com zeros e um valor maior', expr: `analisar_ocupacao([0, 0, 5, 0, 0])`, expected: { media_ocupacao: 1.0, indice_mais_cheia: 2 } },
    ]
  },
  // BLOCO 3
  {
    id: '3.1', block: 3,
    blockTitle: 'Ciclo de Compras e Orçamentos',
    blockLevel: 'Intermediário - Parte 2',
    blockScenario: 'O estoque crítico gerou alertas, e o departamento de suprimentos precisa realizar pedidos de reposição com agilidade. Em Python, você aplicará regras de frete, buscas eficientes em catálogos de fornecedores e acumulação de valores financeiros.',
    blockFocus: 'Funções matemáticas aplicadas a finanças, busca em coleções e funções nativas (sum, round).',
    time: '10 min',
    title: 'Cálculo de Frete Proporcional',
    description: 'Crie uma função chamada calcular_valor_final(valor_compra) que receba um número (float ou int) representando o valor monetário total de uma compra de insumos. Aplique uma taxa de frete de 5% sobre o valor. Porém, se o valor da compra for superior a R$ 1000.00, o frete é totalmente gratuito (0%). Retorne o valor final arredondado para 2 casas decimais usando a função round().',
    signature: 'def calcular_valor_final(valor_compra):\n    # sua solução',
    example: `print(calcular_valor_final(500))   # 525.0 (500 + 25 de frete)\nprint(calcular_valor_final(1200))  # 1200.0 (frete grátis)`,
    starterCode: `def calcular_valor_final(valor_compra):\n    # sua solução aqui\n    pass\n`,
    fnName: 'calcular_valor_final',
    tests: [
      { name: '500 com 5% de frete = 525.0', expr: `calcular_valor_final(500)`, expected: 525.0 },
      { name: '1200 tem frete grátis = 1200.0', expr: `calcular_valor_final(1200)`, expected: 1200.0 },
      { name: '1000 com 5% de frete = 1050.0 (limite não é superior)', expr: `calcular_valor_final(1000)`, expected: 1050.0 },
      { name: '1000.01 tem frete grátis = 1000.01', expr: `calcular_valor_final(1000.01)`, expected: 1000.01 },
      { name: '0 retorna 0', expr: `calcular_valor_final(0)`, expected: 0 },
      { name: 'Arredonda para 2 casas decimais (99.99 -> 104.99)', expr: `calcular_valor_final(99.99)`, expected: 104.99 },
    ]
  },
  {
    id: '3.2', block: 3,
    blockTitle: 'Ciclo de Compras e Orçamentos',
    blockLevel: 'Intermediário - Parte 2',
    blockScenario: 'O estoque crítico gerou alertas, e o departamento de suprimentos precisa realizar pedidos de reposição com agilidade. Em Python, você aplicará regras de frete, buscas eficientes em catálogos de fornecedores e acumulação de valores financeiros.',
    blockFocus: 'Funções matemáticas aplicadas a finanças, busca em coleções e funções nativas (sum, round).',
    time: '15 min',
    title: 'Cotação de Fornecedores',
    description: 'Crie uma função chamada encontrar_melhor_preco(catalogo, nome_insumo) que receba uma lista de dicionários no formato {"fornecedor": "A", "item": "Luva", "preco": 12.50} e uma string com o nome de um insumo. A função deve procurar todas as ofertas daquele insumo e retornar o dicionário completo do fornecedor que oferece o menor preço. Se não houver ofertas, retorne None.',
    signature: 'def encontrar_melhor_preco(catalogo, nome_insumo):\n    # sua solução',
    example: `catalogo = [\n    {"fornecedor": "Fornecedor A", "item": "Luva", "preco": 12.50},\n    {"fornecedor": "Fornecedor B", "item": "Luva", "preco": 10.00}\n]\nprint(encontrar_melhor_preco(catalogo, "Luva"))\n# {'fornecedor': 'Fornecedor B', 'item': 'Luva', 'preco': 10.0}`,
    starterCode: `def encontrar_melhor_preco(catalogo, nome_insumo):\n    # sua solução aqui\n    pass\n`,
    fnName: 'encontrar_melhor_preco',
    tests: [
      { name: 'Retorna o fornecedor B para "Luva" no exemplo', expr: `encontrar_melhor_preco([{"fornecedor": "Fornecedor A", "item": "Luva", "preco": 12.50}, {"fornecedor": "Fornecedor B", "item": "Luva", "preco": 10.00}], "Luva")`, expected: { fornecedor: "Fornecedor B", item: "Luva", preco: 10.0 } },
      { name: 'Ignora itens diferentes do insumo procurado', expr: `encontrar_melhor_preco([{"fornecedor":"A","item":"Capacete","preco":5},{"fornecedor":"B","item":"Luva","preco":30},{"fornecedor":"C","item":"Luva","preco":20}], "Luva")`, expected: { fornecedor: "C", item: "Luva", preco: 20 } },
      { name: 'Retorna None quando o insumo não existe', expr: `encontrar_melhor_preco([{"fornecedor":"A","item":"Luva","preco":10}], "Capacete")`, expected: null },
      { name: 'Retorna None para catálogo vazio', expr: `encontrar_melhor_preco([], "Luva")`, expected: null },
      { name: 'Em empate, retorna o primeiro encontrado', expr: `encontrar_melhor_preco([{"fornecedor":"A","item":"Luva","preco":10},{"fornecedor":"B","item":"Luva","preco":10}], "Luva")`, expected: { fornecedor: "A", item: "Luva", preco: 10 } },
    ]
  },
  {
    id: '3.3', block: 3,
    blockTitle: 'Ciclo de Compras e Orçamentos',
    blockLevel: 'Intermediário - Parte 2',
    blockScenario: 'O estoque crítico gerou alertas, e o departamento de suprimentos precisa realizar pedidos de reposição com agilidade. Em Python, você aplicará regras de frete, buscas eficientes em catálogos de fornecedores e acumulação de valores financeiros.',
    blockFocus: 'Funções matemáticas aplicadas a finanças, busca em coleções e funções nativas (sum, round).',
    time: '20 min',
    title: 'Consolidador de Carrinho de Compras',
    description: 'Crie uma função chamada calcular_total_pedido(itens_pedido) que receba uma lista de dicionários contendo produto, quantidade e preco_unitario. Utilizando funções nativas do Python (como sum()), calcule e retorne o valor financeiro total geral da aquisição combinando todos os itens (quantidade * preco_unitario).',
    signature: 'def calcular_total_pedido(itens_pedido):\n    # sua solução',
    example: `pedido = [\n    {"produto": "Caixa", "quantidade": 2, "preco_unitario": 50},\n    {"produto": "Fita", "quantidade": 3, "preco_unitario": 10}\n]\nprint(calcular_total_pedido(pedido))  # 130 (100 + 30)`,
    starterCode: `def calcular_total_pedido(itens_pedido):\n    # sua solução aqui\n    pass\n`,
    fnName: 'calcular_total_pedido',
    tests: [
      { name: 'Retorna 130 para o exemplo (2*50 + 3*10)', expr: `calcular_total_pedido([{"produto": "Caixa", "quantidade": 2, "preco_unitario": 50}, {"produto": "Fita", "quantidade": 3, "preco_unitario": 10}])`, expected: 130 },
      { name: 'Retorna 0 para carrinho vazio', expr: `calcular_total_pedido([])`, expected: 0 },
      { name: 'Funciona com um único item', expr: `calcular_total_pedido([{"produto": "X", "quantidade": 3, "preco_unitario": 10}])`, expected: 30 },
      { name: 'Funciona com valores decimais', expr: `abs(calcular_total_pedido([{"produto": "A", "quantidade": 2, "preco_unitario": 10.5}, {"produto": "B", "quantidade": 1, "preco_unitario": 5.25}]) - 26.25) < 0.001`, expected: true },
      { name: 'Usa quantidade corretamente (não soma só preços)', expr: `calcular_total_pedido([{"produto": "A", "quantidade": 4, "preco_unitario": 25}])`, expected: 100 },
      { name: 'Usa sum() na implementação', sourceCheck: (code) => /\bsum\s*\(/.test(code) },
    ]
  },
  // BLOCO 4
  {
    id: '4.1', block: 4,
    blockTitle: 'Rastreamento de Pedidos e Logística de Expedição',
    blockLevel: 'Avançado',
    blockScenario: 'Os insumos chegaram, foram devidamente armazenados e agora os pedidos finais precisam ser despachados. É hora de usar o poder de ordenação e filtragem avançada do Python para isolar pendências, auditar prazos (SLA) e estruturar a fila inteligente de expedição.',
    blockFocus: 'Filtragem avançada, tratamento de prazos e ordenação customizada (sorted/lambda).',
    time: '10 min',
    title: 'Filtro de Pedidos Pendentes',
    description: 'Crie uma função chamada filtrar_pendentes(pedidos) que receba uma lista de dicionários contendo id e status. A função deve retornar uma nova lista apenas com os pedidos cujo status não seja "Entregue" e não seja "Cancelado".',
    signature: 'def filtrar_pendentes(pedidos):\n    # sua solução',
    example: `lista = [\n    {"id": 1, "status": "Entregue"},\n    {"id": 2, "status": "Em Trânsito"},\n    {"id": 3, "status": "Pendente"}\n]\nprint(filtrar_pendentes(lista))\n# [{'id': 2, 'status': 'Em Trânsito'}, {'id': 3, 'status': 'Pendente'}]`,
    starterCode: `def filtrar_pendentes(pedidos):\n    # sua solução aqui\n    pass\n`,
    fnName: 'filtrar_pendentes',
    tests: [
      { name: 'Retorna pedidos 2 e 3 do exemplo', expr: `filtrar_pendentes([{"id": 1, "status": "Entregue"}, {"id": 2, "status": "Em Trânsito"}, {"id": 3, "status": "Pendente"}])`, expected: [{ id: 2, status: "Em Trânsito" }, { id: 3, status: "Pendente" }] },
      { name: 'Remove "Entregue" e "Cancelado"', expr: `filtrar_pendentes([{"id":1,"status":"Entregue"},{"id":2,"status":"Cancelado"},{"id":3,"status":"Aguardando"}])`, expected: [{ id: 3, status: "Aguardando" }] },
      { name: 'Retorna lista vazia quando todos estão Entregue/Cancelado', expr: `filtrar_pendentes([{"id":1,"status":"Entregue"},{"id":2,"status":"Cancelado"}])`, expected: [] },
      { name: 'Retorna lista vazia para lista vazia', expr: `filtrar_pendentes([])`, expected: [] },
    ]
  },
  {
    id: '4.2', block: 4,
    blockTitle: 'Rastreamento de Pedidos e Logística de Expedição',
    blockLevel: 'Avançado',
    blockScenario: 'Os insumos chegaram, foram devidamente armazenados e agora os pedidos finais precisam ser despachados. É hora de usar o poder de ordenação e filtragem avançada do Python para isolar pendências, auditar prazos (SLA) e estruturar a fila inteligente de expedição.',
    blockFocus: 'Filtragem avançada, tratamento de prazos e ordenação customizada (sorted/lambda).',
    time: '15 min',
    title: 'Auditoria de Prazos (SLA)',
    description: 'Crie uma função chamada auditar_atrasos(pedidos, limite_dias) que receba uma lista de dicionários contendo id e dias_atraso, além de um número inteiro representando o limite tolerável. A função deve retornar uma lista contendo apenas os IDs dos pedidos que possuem dias de atraso estritamente maiores que o limite estipulado.',
    signature: 'def auditar_atrasos(pedidos, limite_dias):\n    # sua solução',
    example: `pedidos = [\n    {"id": 101, "dias_atraso": 1},\n    {"id": 102, "dias_atraso": 5},\n    {"id": 103, "dias_atraso": 4}\n]\nprint(auditar_atrasos(pedidos, 3))  # [102, 103]`,
    starterCode: `def auditar_atrasos(pedidos, limite_dias):\n    # sua solução aqui\n    pass\n`,
    fnName: 'auditar_atrasos',
    tests: [
      { name: 'Retorna [102, 103] para o exemplo (limite 3)', expr: `auditar_atrasos([{"id": 101, "dias_atraso": 1}, {"id": 102, "dias_atraso": 5}, {"id": 103, "dias_atraso": 4}], 3)`, expected: [102, 103] },
      { name: 'Não inclui pedidos com atraso exatamente igual ao limite', expr: `auditar_atrasos([{"id": 1, "dias_atraso": 3}], 3)`, expected: [] },
      { name: 'Respeita outro limite (limite 5)', expr: `auditar_atrasos([{"id":1,"dias_atraso":5},{"id":2,"dias_atraso":6},{"id":3,"dias_atraso":2}], 5)`, expected: [2] },
      { name: 'Retorna lista vazia para lista vazia', expr: `auditar_atrasos([], 3)`, expected: [] },
      { name: 'Retorna apenas os IDs (números)', expr: `auditar_atrasos([{"id": 99, "dias_atraso": 7}], 2)`, expected: [99] },
    ]
  },
  {
    id: '4.3', block: 4,
    blockTitle: 'Rastreamento de Pedidos e Logística de Expedição',
    blockLevel: 'Avançado',
    blockScenario: 'Os insumos chegaram, foram devidamente armazenados e agora os pedidos finais precisam ser despachados. É hora de usar o poder de ordenação e filtragem avançada do Python para isolar pendências, auditar prazos (SLA) e estruturar a fila inteligente de expedição.',
    blockFocus: 'Filtragem avançada, tratamento de prazos e ordenação customizada (sorted/lambda).',
    time: '20 min',
    title: 'Fila de Prioridade de Expedição',
    description: 'Crie uma função chamada ordenar_fila_expedicao(pedidos) que receba uma lista de dicionários com id e prioridade (onde a prioridade varia de 1 a 3). Utilize a função sorted() do Python com uma chave customizada (lambda) para ordenar os pedidos de forma decrescente pela prioridade (prioridade 3 primeiro). Caso dois pedidos tenham exatamente a mesma prioridade, ordene pelo id em ordem crescente (ID menor primeiro). Retorne a nova lista ordenada.',
    signature: 'def ordenar_fila_expedicao(pedidos):\n    # sua solução',
    example: `fila = [\n    {"id": 2, "prioridade": 2},\n    {"id": 1, "prioridade": 3},\n    {"id": 3, "prioridade": 3}\n]\nprint(ordenar_fila_expedicao(fila))\n# [{'id': 1, 'prioridade': 3}, {'id': 3, 'prioridade': 3}, {'id': 2, 'prioridade': 2}]`,
    starterCode: `def ordenar_fila_expedicao(pedidos):\n    # sua solução aqui\n    pass\n`,
    fnName: 'ordenar_fila_expedicao',
    tests: [
      { name: 'Ordena pelo exemplo corretamente', expr: `ordenar_fila_expedicao([{"id": 2, "prioridade": 2}, {"id": 1, "prioridade": 3}, {"id": 3, "prioridade": 3}])`, expected: [{ id: 1, prioridade: 3 }, { id: 3, prioridade: 3 }, { id: 2, prioridade: 2 }] },
      { name: 'Prioridade maior vem antes', expr: `ordenar_fila_expedicao([{"id": 1, "prioridade": 1}, {"id": 2, "prioridade": 3}])`, expected: [{ id: 2, prioridade: 3 }, { id: 1, prioridade: 1 }] },
      { name: 'Em empate de prioridade, id menor vem antes', expr: `ordenar_fila_expedicao([{"id": 10, "prioridade": 2}, {"id": 2, "prioridade": 2}])`, expected: [{ id: 2, prioridade: 2 }, { id: 10, prioridade: 2 }] },
      { name: 'Retorna lista vazia para lista vazia', expr: `ordenar_fila_expedicao([])`, expected: [] },
      { name: 'Funciona com um único item', expr: `ordenar_fila_expedicao([{"id": 7, "prioridade": 2}])`, expected: [{ id: 7, prioridade: 2 }] },
    ]
  },
];

// ==================== FIGMA DESIGN TRACK ====================
// New 60-minute prototyping track. Each block is a single design brief;
// deliveries are Figma links stored in Firestore and validated by votes.
const FIGMA_BLOCKS = [
  {
    block: 1,
    title: 'A Portaria do CD',
    subtitle: 'Tela de Validação de Acesso',
    level: 'Baixo',
    levelNote: 'Sprint rápida de UI',
    focus: 'Componentes básicos, estados e tipografia',
    estimate: 60,
    scenario: 'O porteiro do Centro de Distribuição LogiFlow precisa de uma tela extremamente limpa e direta em um tablet para digitar ou simular a leitura de crachás de funcionários. A interface não pode gerar dúvidas visuais.',
    challenge: 'Desenhe a Tela de Portaria contendo um campo de input de texto para o código do crachá, um botão de ação principal (“Verificar Acesso”) e um espaço reservado para o feedback visual, que mudará de estado dependendo do resultado.',
    deliverables: [
      'Campo de input de texto para inserir o código do crachá.',
      'Botão de ação principal com o rótulo “Verificar Acesso”.',
      'Área de feedback visual preparada para os três estados.',
      'Estado inicial: campo vazio, sem mensagem de erro.',
      'Estado de sucesso: crachá válido “A12345”, card verde com os dados do colaborador.',
      'Estado de erro: crachá inválido, alerta visual claro de acesso negado.'
    ],
    constraints: [
      'Paleta restrita a no máximo 3 cores: fundo neutro, cor primária para ações e cores de feedback (verde para sucesso, vermelho para erro).',
      'Entregue os 3 estados no Figma usando Variants ou frames separados.',
      'Foco em componentes básicos, estados e tipografia, sem excesso de elementos.'
    ],
    frame: 'Tablet — frame fixo (ex.: 1024 × 768 px)'
  },
  {
    block: 2,
    title: 'Painel de Controle de Estoque Crítico',
    subtitle: 'Dashboard UI',
    level: 'Intermediário',
    levelNote: 'Auto Layout e hierarquia',
    focus: 'Auto Layout, hierarquia visual e badges',
    estimate: 60,
    scenario: 'O almoxarife chefe chega para o turno e precisa visualizar imediatamente quais produtos atingiram nível crítico de estoque e exigem reposição urgente, sem precisar caçar a informação em planilhas.',
    challenge: 'Projete um Dashboard de Ruptura de Estoque contendo um cabeçalho com o título do setor e um indicador numérico total de itens em alerta, além de uma listagem com pelo menos 3 cards de produtos em situação crítica.',
    deliverables: [
      'Cabeçalho com o título do setor e o total de itens em alerta.',
      'Listagem com pelo menos 3 cards de produtos em situação crítica.',
      'Cada card deve exibir nome do produto, quantidade atual, quantidade mínima exigida e tag de alerta visual.',
      'O card do produto deve ser um Componente reutilizável do Figma.'
    ],
    constraints: [
      'Uso obrigatório de Auto Layout em todos os elementos da listagem de cards.',
      'Espaçamentos consistentes de 8 px e 16 px.',
      'Hierarquia visual clara: o alerta precisa ser percebido em poucos segundos.'
    ],
    frame: 'Desktop — 1440 px (ou tablet, se justificado)'
  },
  {
    block: 3,
    title: 'Central de Cotação de Insumos',
    subtitle: 'Interface de Comparação',
    level: 'Intermediário-Avançado',
    levelNote: 'Variantes e comparação',
    focus: 'Variantes de componentes, tabelas e cards comparativos',
    estimate: 60,
    scenario: 'O setor de compras precisa comparar em tempo real as cotações de um mesmo insumo fornecidas por diferentes parceiros para decidir qual oferta adicionar ao carrinho de compras com o menor custo.',
    challenge: 'Crie uma Tela de Comparação de Fornecedores para um insumo (ex.: “Luvas de Proteção”) exibindo um card em destaque com o produto selecionado, uma tabela ou grid lateral com 3 fornecedores e um botão de ação para “Selecionar Melhor Oferta”.',
    deliverables: [
      'Card em destaque com o produto selecionado.',
      'Tabela ou grid lateral com 3 fornecedores diferentes.',
      'Cada fornecedor deve exibir nome, preço unitário e prazo de entrega.',
      'Botão de ação “Selecionar Melhor Oferta”.',
      'Card do fornecedor com as variantes Padrão e Selecionado.'
    ],
    constraints: [
      'O card do fornecedor deve possuir duas variantes: Padrão e Selecionado (destaque em borda/cor).',
      'O layout deve caber perfeitamente em um frame fixo (iPhone 14 ou Desktop 1440 px), sem rolagem infinita.',
      'A comparação de preços deve ficar evidente sem exigir esforço de leitura.'
    ],
    frame: 'Mobile iPhone 14 ou Desktop 1440 px — frame fixo'
  },
  {
    block: 4,
    title: 'O Painel de Expedição e Rastreio',
    subtitle: 'Prototipagem Interativa',
    level: 'Avançado',
    levelNote: 'Fluxo e prototipagem',
    focus: 'Fluxo, interações de clique e transição de telas',
    estimate: 60,
    scenario: 'O operador de logística precisa gerenciar a fila de expedição de pedidos do dia. Ao clicar em um pedido específico na fila, o sistema deve abrir uma gaveta (drawer) ou transicionar para uma tela detalhada mostrando a linha do tempo (timeline) do status da entrega.',
    challenge: 'Prototipe um fluxo de duas telas conectadas: a Fila de Expedição, com pelo menos 3 pedidos ordenados por prioridade (ID e status atual), e os Detalhes do Pedido, uma tela ou overlay que abre ao clicar no primeiro pedido com a timeline de entrega detalhada.',
    deliverables: [
      'Tela 1 — Fila de Expedição com pelo menos 3 pedidos ordenados por prioridade.',
      'Cada pedido deve exibir ID e status atual (“Em Trânsito” ou “Pendente”).',
      'Tela 2 — Detalhes do Pedido em tela cheia ou overlay (drawer).',
      'Timeline de entrega detalhada dentro dos detalhes do pedido.',
      'Protótipo conectado da Tela 1 para a Tela 2.'
    ],
    constraints: [
      'Conexão prototipada obrigatória usando a aba Prototype do Figma.',
      'Ligue o card do pedido na Tela 1 à Tela 2 usando Smart Animate ou Slide In.',
      'Entregue apenas o fluxo de ida: clique no pedido → abertura dos detalhes.'
    ],
    frame: 'Desktop — 1440 px (drawer/overlay)'
  }
];

function getFigmaBlock(blockNum) {
  return FIGMA_BLOCKS.find((b) => b.block === Number(blockNum)) || null;
}

function getChallenges(lang) {
  return CHALLENGES_BY_LANG[lang] || [];
}

function getBlocks(lang) {
  if (lang === 'figma') {
    return FIGMA_BLOCKS.map((b) => Object.assign({}, b, { challengeIds: [] }));
  }
  const list = getChallenges(lang);
  const map = new Map();
  for (const c of list) {
    if (!map.has(c.block)) {
      map.set(c.block, { block: c.block, title: c.blockTitle, level: c.blockLevel, scenario: c.blockScenario, focus: c.blockFocus, challengeIds: [] });
    }
    map.get(c.block).challengeIds.push(c.id);
  }
  return Array.from(map.values());
}

function getBlockChallenges(lang, blockNum) {
  return getChallenges(lang).filter((c) => c.block === blockNum);
}
// ==================== STATE ====================
const STORAGE_KEY = 'code-arena-v4';
const DURATION_MS = 60 * 60 * 1000; // default: 1 hour per code block
const TRACK_DURATION_MS = {
  javascript: 60 * 60 * 1000,
  python: 60 * 60 * 1000,
  figma: 60 * 60 * 1000, // 60 minutes per design block
};

function getDurationMs(lang) {
  return TRACK_DURATION_MS[lang] || DURATION_MS;
}

function defaultChallengeState(c) {
  return { id: c.id, solved: false, solvedAtMs: null, code: c.starterCode };
}

function defaultBlockState(lang, blockNum) {
  const challenges = getBlockChallenges(lang, blockNum);
  const map = {};
  challenges.forEach((c) => { map[c.id] = defaultChallengeState(c); });
  return {
    lang,
    block: blockNum,
    started: false,
    startTime: null,
    elapsedMs: 0,
    finished: false,
    finishTime: null,
    timedOut: false,
    currentChallengeId: challenges.length ? challenges[0].id : null,
    challenges: map,
    // Figma track: local marker for the player's submitted link.
    figmaSubmitted: false,
    figmaUrl: '',
    figmaSubmittedAt: null,
  };
}

const state = {
  lang: null,
  activeBlock: null,
  blocks: {}, // key: `${lang}:${block}`
};

let timerInterval = null;
let pendingAction = null;

// ==================== DOM ====================
const $ = (id) => document.getElementById(id);
const screenHome = $('screenHome');
const screenBlocks = $('screenBlocks');
const screenWorkspace = $('screenWorkspace');
const screenFinish = $('screenFinish');
const timerPill = $('timerPill');
const timerLabel = $('timerLabel');
const timerValue = $('timerValue');
const progressPill = $('progressPill');
const progressText = $('progressText');
const chooseJs = $('chooseJs');
const choosePy = $('choosePy');
const chooseFigma = $('chooseFigma');
const blocksGrid = $('blocksGrid');
const blocksTitle = $('blocksTitle');
const blocksLead = $('blocksLead');
const btnBackHome = $('btnBackHome');
const btnBackBlocks = $('btnBackBlocks');
const challengeNav = $('challengeNav');
const sidebarLangLabel = $('sidebarLangLabel');
const sidebarTitle = $('sidebarTitle');
const sidebarBlockName = $('sidebarBlockName');
const sidebarProgressFill = $('sidebarProgressFill');
const sidebarProgressText = $('sidebarProgressText');
const challengeBreadcrumb = $('challengeBreadcrumb');
const challengeTitle = $('challengeTitle');
const challengeTimeTag = $('challengeTimeTag');
const challengeStatusTag = $('challengeStatusTag');
const challengeDescription = $('challengeDescription');
const challengeContext = $('challengeContext');
const challengeExample = $('challengeExample');
const challengeExampleWrap = $('challengeExampleWrap');
const challengeSignature = $('challengeSignature');
const editor = $('editor');
const editorGutter = $('editorGutter');
const btnRun = $('btnRun');
const btnReset = $('btnReset');
const btnNext = $('btnNext');
const editorStatus = $('editorStatus');
const resultsList = $('resultsList');
const resultsSummary = $('resultsSummary');
const solvedTime = $('solvedTime');
const solvedTimeValue = $('solvedTimeValue');
const modalOverlay = $('modalOverlay');
const modalTitle = $('modalTitle');
const modalBody = $('modalBody');
const modalCancel = $('modalCancel');
const modalConfirm = $('modalConfirm');
const brandHome = $('brandHome');
const finishEyebrow = $('finishEyebrow');
const finishTitle = $('finishTitle');
const finishLead = $('finishLead');
const finishSolved = $('finishSolved');
const finishTime = $('finishTime');
const finishRemaining = $('finishRemaining');
const btnFinishReview = $('btnFinishReview');
const btnFinishBlocks = $('btnFinishBlocks');
const btnFinishHome = $('btnFinishHome');
const toastEl = $('toast');
const blockScenario = $('blockScenario');
const blockFocus = $('blockFocus');
const modalNameField = $('modalNameField');
const modalPlayerName = $('modalPlayerName');
const modalNameNote = $('modalNameNote');
const modalReset = $('modalReset');
const btnResetBlock = $('btnResetBlock');
const rankingPanel = $('rankingPanel');
const rankingTitle = $('rankingTitle');
const rankingLead = $('rankingLead');
const rankingBlockSelect = $('rankingBlockSelect');
const rankingBody = $('rankingBody');
const rankingNote = $('rankingNote');
const rankingCompetitors = $('rankingCompetitors');
const rankingBestTime = $('rankingBestTime');
const rankingFinished = $('rankingFinished');
const rankingPodium = $('rankingPodium');
const btnRefreshRanking = $('btnRefreshRanking');
const figmaPanel = $('figmaPanel');
const figmaBlockSelect = $('figmaBlockSelect');
const figmaSubmitForm = $('figmaSubmitForm');
const figmaPlayerName = $('figmaPlayerName');
const figmaLinkInput = $('figmaLinkInput');
const figmaSubmitNote = $('figmaSubmitNote');
const figmaList = $('figmaList');
const figmaNote = $('figmaNote');
const btnRefreshFigma = $('btnRefreshFigma');
const codeWorkspace = $('codeWorkspace');
const designWorkspace = $('designWorkspace');
const designSidebar = $('designSidebar');
const designBreadcrumb = $('designBreadcrumb');
const designTitle = $('designTitle');
const designSubtitle = $('designSubtitle');
const designLevelTag = $('designLevelTag');
const designTimeTag = $('designTimeTag');
const designStatusTag = $('designStatusTag');
const designSubmittedTime = $('designSubmittedTime');
const designSubmittedTimeValue = $('designSubmittedTimeValue');
const designScenario = $('designScenario');
const designFrame = $('designFrame');
const designChallenge = $('designChallenge');
const designDeliverables = $('designDeliverables');
const designConstraints = $('designConstraints');
const designDeliveryStatus = $('designDeliveryStatus');
const designSubmitForm = $('designSubmitForm');
const designPlayerName = $('designPlayerName');
const designLinkInput = $('designLinkInput');
const designSubmitNote = $('designSubmitNote');
const designCurrentLink = $('designCurrentLink');
const btnDesignGallery = $('btnDesignGallery');
const btnDesignFinish = $('btnDesignFinish');
const finishSaveBox = $('finishSaveBox');
const finishSolvedLabel = $('finishSolvedLabel');
const playerNameInput = $('playerNameInput');
const btnSaveResult = $('btnSaveResult');
const saveResultNote = $('saveResultNote');

// ==================== UTIL ====================
function formatMs(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function formatMsLong(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return h + 'h ' + String(m).padStart(2, '0') + 'm ' + String(s).padStart(2, '0') + 's';
  return String(m).padStart(2, '0') + 'm ' + String(s).padStart(2, '0') + 's';
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function blockKey(lang, blockNum) {
  return lang + ':' + blockNum;
}

function getActiveBlockState() {
  if (!state.lang || !state.activeBlock) return null;
  return state.blocks[blockKey(state.lang, state.activeBlock)] || null;
}

function ensureBlockState(lang, blockNum) {
  const key = blockKey(lang, blockNum);
  if (!state.blocks[key]) {
    state.blocks[key] = defaultBlockState(lang, blockNum);
  } else {
    const b = state.blocks[key];
    const challenges = getBlockChallenges(lang, blockNum);
    if (!b.challenges) b.challenges = {};
    for (const c of challenges) {
      if (!b.challenges[c.id]) b.challenges[c.id] = defaultChallengeState(c);
      else {
        if (typeof b.challenges[c.id].code !== 'string') b.challenges[c.id].code = c.starterCode;
        if (typeof b.challenges[c.id].solved !== 'boolean') b.challenges[c.id].solved = false;
      }
    }
    if (!b.currentChallengeId || !b.challenges[b.currentChallengeId]) {
      b.currentChallengeId = challenges[0] ? challenges[0].id : null;
    }
    if (typeof b.figmaSubmitted !== 'boolean') b.figmaSubmitted = false;
    if (typeof b.figmaUrl !== 'string') b.figmaUrl = '';
    if (b.figmaSubmittedAt === undefined) b.figmaSubmittedAt = null;
  }
  return state.blocks[key];
}

// ==================== PERSISTENCE ====================
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return;
    if (typeof data.lang === 'string') state.lang = data.lang;
    if (typeof data.activeBlock === 'number') state.activeBlock = data.activeBlock;
    if (data.blocks && typeof data.blocks === 'object') state.blocks = data.blocks;
  } catch (e) { /* ignore */ }
}

function resetBlockState(lang, blockNum) {
  const key = blockKey(lang, blockNum);
  state.blocks[key] = defaultBlockState(lang, blockNum);
  saveState();
}
// ==================== TIMER ====================
function getElapsedMs(bs) {
  if (!bs || !bs.started || !bs.startTime) return 0;
  if (bs.finished) return bs.elapsedMs || 0;
  return Math.max(0, Date.now() - bs.startTime);
}

function getRemainingMs(bs) {
  return Math.max(0, getDurationMs(bs && bs.lang) - getElapsedMs(bs));
}

function updateTimerDisplay() {
  const bs = getActiveBlockState();
  if (!bs || !bs.started) {
    timerValue.textContent = formatMs(getDurationMs(state.lang || 'javascript'));
    timerPill.classList.remove('running', 'warning', 'danger');
    timerLabel.textContent = 'Tempo do bloco';
    return;
  }
  const remaining = getRemainingMs(bs);
  timerValue.textContent = formatMs(remaining);
  timerPill.classList.toggle('running', bs.started && !bs.finished);
  timerPill.classList.toggle('warning', bs.started && !bs.finished && remaining <= 10 * 60 * 1000 && remaining > 5 * 60 * 1000);
  timerPill.classList.toggle('danger', bs.started && !bs.finished && remaining <= 5 * 60 * 1000);
  timerLabel.textContent = bs.finished ? 'Tempo do bloco' : 'Tempo restante';

  if (bs.started && !bs.finished && remaining <= 0) {
    handleTimeUp();
  }
}

function startTimer() {
  stopTimer();
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    const bs = getActiveBlockState();
    if (bs && bs.started && !bs.finished) {
      bs.elapsedMs = getElapsedMs(bs);
      if (Date.now() % 5000 < 1100) saveState();
    }
    updateTimerDisplay();
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function handleTimeUp() {
  const bs = getActiveBlockState();
  if (!bs || bs.finished) return;
  bs.elapsedMs = getDurationMs(bs.lang);
  bs.finished = true;
  bs.timedOut = true;
  bs.finishTime = Date.now();
  saveState();
  stopTimer();
  updateTimerDisplay();
  showFinishScreen(true);
}

// ==================== PROGRESS ====================
function blockSolvedCount(bs) {
  if (!bs || !bs.challenges) return 0;
  return Object.values(bs.challenges).filter((c) => c.solved).length;
}

function blockTotalCount(lang, blockNum) {
  if (lang === 'figma') return 1;
  return getBlockChallenges(lang, blockNum).length;
}

function updateGlobalProgress() {
  const bs = getActiveBlockState();
  if (!bs) {
    if (state.lang === 'figma') {
      const blocks = getBlocks('figma');
      let delivered = 0;
      blocks.forEach((b) => {
        const bstate = state.blocks[blockKey('figma', b.block)];
        if (bstate && bstate.figmaSubmitted) delivered++;
      });
      progressText.textContent = delivered + '/' + blocks.length + ' entregues';
    } else if (state.lang) {
      const blocks = getBlocks(state.lang);
      let solved = 0;
      let total = 0;
      blocks.forEach((b) => {
        total += b.challengeIds.length;
        const bstate = state.blocks[blockKey(state.lang, b.block)];
        if (bstate) solved += blockSolvedCount(bstate);
      });
      progressText.textContent = solved + '/' + total + ' concluídos';
    } else {
      progressText.textContent = '0/12 concluídos';
    }
    return;
  }
  if (bs.lang === 'figma') {
    progressText.textContent = bs.figmaSubmitted ? 'Entrega enviada' : 'Entrega pendente';
    sidebarProgressFill.style.width = bs.figmaSubmitted ? '100%' : '0%';
    sidebarProgressText.textContent = bs.figmaSubmitted ? '1 de 1' : '0 de 1';
    return;
  }
  const solved = blockSolvedCount(bs);
  const total = blockTotalCount(bs.lang, bs.block);
  progressText.textContent = solved + '/' + total + ' concluídos';
  sidebarProgressFill.style.width = ((solved / total) * 100) + '%';
  sidebarProgressText.textContent = solved + ' de ' + total;
}
// ==================== PYTHON RUNTIME (Pyodide lazy load) ====================
let pyodideReadyPromise = null;
let pyodideObj = null;

function loadPyodideIfNeeded() {
  if (pyodideObj) return Promise.resolve(pyodideObj);
  if (pyodideReadyPromise) return pyodideReadyPromise;
  pyodideReadyPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
    script.onload = async () => {
      try {
        pyodideObj = await loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' });
        resolve(pyodideObj);
      } catch (e) { reject(e); }
    };
    script.onerror = () => reject(new Error('Falha ao carregar o runtime Python (Pyodide). Verifique sua conexão.'));
    document.head.appendChild(script);
  });
  return pyodideReadyPromise;
}

function pyEscape(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

// ==================== RUN / EVALUATE ====================
function getUserFunction(code, fnName) {
  const accented = fnName.replace('Cracha', 'Crachá');
  const names = Array.from(new Set([fnName, accented]));
  const lookup = names.map((n) => '(typeof ' + n + ' === "function") ? ' + n).join(' : ') + ' : undefined';
  const wrapped = '"use strict";\n' + code + '\n; return (' + lookup + ');';
  const factory = new Function(wrapped);
  return factory();
}

async function runTests() {
  const bs = getActiveBlockState();
  if (!bs) return;
  const lang = bs.lang;
  const c = getChallenges(lang).find((x) => x.id === bs.currentChallengeId && x.block === bs.block);
  if (!c) return;
  const cs = bs.challenges[c.id];
  const code = editor.value;
  cs.code = code;
  saveState();

  editorStatus.textContent = lang === 'python' ? 'Carregando Python e executando...' : 'Executando...';
  btnRun.disabled = true;

  try {
    let results = [];
    if (lang === 'python') {
      results = await runPythonTests(c, code);
    } else {
      results = runJsTests(c, code);
    }
    renderResults(results);
    handleTestOutcome(bs, c, cs, results);
  } catch (e) {
    renderResults([{ name: 'Erro ao executar', pass: false, detail: e.message || String(e) }]);
    editorStatus.textContent = 'Erro ao executar os testes.';
  } finally {
    btnRun.disabled = false;
  }
}

function runJsTests(c, code) {
  let fn;
  let compileError = null;
  try { fn = getUserFunction(code, c.fnName); } catch (e) { compileError = e; }
  const results = [];
  if (compileError) {
    results.push({ name: 'Erro ao carregar sua função', pass: false, detail: compileError.message });
    return results;
  }
  if (typeof fn !== 'function') {
    results.push({ name: 'Função não encontrada', pass: false, detail: 'Não foi encontrada uma função chamada "' + c.fnName + '". Verifique o nome da função.' });
    return results;
  }
  for (const t of c.tests) {
    try {
      const ok = t.sourceCheck ? !!t.run(fn, code) : !!t.run(fn);
      results.push({ name: t.name, pass: ok, detail: ok ? 'Passou' : 'Retornou um resultado diferente do esperado.' });
    } catch (e) {
      results.push({ name: t.name, pass: false, detail: 'Erro durante a execução: ' + e.message });
    }
  }
  return results;
}

async function runPythonTests(c, code) {
  const py = await loadPyodideIfNeeded();
  // load user code
  try {
    py.runPython(code);
  } catch (e) {
    return [{ name: 'Erro ao carregar seu código', pass: false, detail: String(e.message || e).split('\n').slice(-2).join(' ') }];
  }
  // check function exists
  let exists = false;
  try { exists = py.runPython(`callable(${c.fnName})`); } catch (e) { exists = false; }
  if (!exists) {
    return [{ name: 'Função não encontrada', pass: false, detail: 'Não foi encontrada uma função chamada "' + c.fnName + '". Verifique o nome da função.' }];
  }

  const results = [];
  for (const t of c.tests) {
    if (t.sourceCheck) {
      const ok = !!t.sourceCheck(code);
      results.push({ name: t.name, pass: ok, detail: ok ? 'Passou' : 'A implementação não atende ao requisito pedido.' });
      continue;
    }
    try {
      const expr = t.expr;
      const actualJson = py.runPython(`
import json
try:
    __result = ${expr}
    __ok = True
    __err = ""
    __json = json.dumps(__result)
except Exception as e:
    __ok = False
    __err = str(e)
    __json = "null"
json.dumps({"ok": __ok, "err": __err, "json": __json})
`);
      const parsed = JSON.parse(actualJson);
      if (!parsed.ok) {
        results.push({ name: t.name, pass: false, detail: 'Erro durante a execução: ' + parsed.err });
        continue;
      }
      const actual = JSON.parse(parsed.json);
      const ok = deepEqual(actual, t.expected);
      results.push({
        name: t.name,
        pass: ok,
        detail: ok ? 'Passou' : ('Esperado: ' + JSON.stringify(t.expected) + ' | Obtido: ' + JSON.stringify(actual))
      });
    } catch (e) {
      results.push({ name: t.name, pass: false, detail: 'Erro durante a execução: ' + (e.message || String(e)) });
    }
  }
  return results;
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 0.001;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
    return true;
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a).sort();
    const kb = Object.keys(b).sort();
    if (ka.length !== kb.length) return false;
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] !== kb[i]) return false;
      if (!deepEqual(a[ka[i]], b[kb[i]])) return false;
    }
    return true;
  }
  return false;
}

function handleTestOutcome(bs, c, cs, results) {
  const passed = results.filter((r) => r.pass).length;
  const total = results.length;
  const allPassed = passed === total && total > 0;

  if (allPassed) {
    if (!cs.solved) {
      cs.solved = true;
      cs.solvedAtMs = getElapsedMs(bs);
      saveState();
      renderNav();
      updateGlobalProgress();
      showToast('Desafio concluído!');

      if (blockSolvedCount(bs) === blockTotalCount(bs.lang, bs.block)) {
        bs.finished = true;
        bs.timedOut = false;
        bs.finishTime = Date.now();
        bs.elapsedMs = getElapsedMs(bs);
        saveState();
        stopTimer();
        updateTimerDisplay();
        syncSolvedUI();
        editorStatus.textContent = 'Todos os desafios do bloco foram concluídos!';
        setTimeout(() => showFinishScreen(false), 900);
        return;
      }
    }
    syncSolvedUI();
    editorStatus.textContent = 'Todos os testes passaram.';
  } else {
    editorStatus.textContent = passed + ' de ' + total + ' testes passaram.';
  }
}

function renderResults(results) {
  const passed = results.filter((r) => r.pass).length;
  const total = results.length;
  const allPassed = passed === total && total > 0;

  resultsSummary.textContent = passed + '/' + total + ' testes passaram';
  resultsSummary.className = 'results-summary ' + (allPassed ? 'pass' : 'fail');

  let html = '';
  for (const r of results) {
    const cls = r.pass ? 'pass' : 'fail';
    const icon = r.pass ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-xmark"></i>';
    html += '<div class="result-item ' + cls + '">';
    html += '<span class="result-icon">' + icon + '</span>';
    html += '<div class="result-body">';
    html += '<div class="result-name">' + escapeHtml(r.name) + '</div>';
    html += '<div class="result-detail">' + escapeHtml(r.detail) + '</div>';
    html += '</div>';
    html += '</div>';
  }
  resultsList.innerHTML = html;
}
// ==================== NAV / BLOCKS RENDER ====================
function renderBlocksScreen() {
  const lang = state.lang || 'javascript';
  const blocks = getBlocks(lang);
  const track = TRACKS[lang];
  const isDesign = lang === 'figma';
  blocksTitle.textContent = 'Blocos de ' + track.label;

  if (isDesign) {
    blocksLead.textContent = 'Selecione um bloco de prototipagem. Cada bloco tem 60 minutos, um briefing de design e um espaço para enviar o link do Figma. Os links podem receber votos de validação (não contam para o ranking).';
  } else {
    blocksLead.textContent = 'Selecione um bloco para iniciar. Cada bloco tem 3 desafios e um cronômetro de 1 hora. O tempo começa quando você iniciar o bloco.';
  }

  if (rankingPanel) rankingPanel.hidden = isDesign;
  if (figmaPanel) figmaPanel.hidden = !isDesign;
  if (isDesign && figmaBlockSelect) {
    const current = Number(figmaBlockSelect.value) || 1;
    const target = state.activeBlock || current;
    figmaBlockSelect.value = String(Math.min(4, Math.max(1, target)));
  }

  let html = '';
  for (const b of blocks) {
    const bs = ensureBlockState(lang, b.block);
    const solved = isDesign ? (bs.figmaSubmitted ? 1 : 0) : blockSolvedCount(bs);
    const total = isDesign ? 1 : b.challengeIds.length;
    const pct = isDesign ? (solved ? 100 : 0) : Math.round((solved / total) * 100);
    let statusLabel = 'Não iniciado';
    let statusClass = '';
    if (bs.finished && (isDesign ? bs.figmaSubmitted : solved === total)) { statusLabel = 'Concluído'; statusClass = 'is-done'; }
    else if (bs.finished && bs.timedOut) { statusLabel = 'Tempo encerrado'; statusClass = 'is-timeout'; }
    else if (isDesign && bs.figmaSubmitted) { statusLabel = 'Entrega enviada'; statusClass = 'is-done'; }
    else if (bs.finished) { statusLabel = 'Finalizado'; }
    else if (bs.started) { statusLabel = 'Em andamento'; statusClass = 'is-active'; }

    const timeInfo = bs.started
      ? (bs.finished ? ('Tempo: ' + formatMsLong(bs.elapsedMs || getElapsedMs(bs))) : ('Restante: ' + formatMs(getRemainingMs(bs))))
      : (formatMs(getDurationMs(lang)) + ' disponíveis');

    html += '<button class="block-card' + (isDesign ? ' block-card-design' : '') + '" type="button" data-block="' + b.block + '">';
    html += '  <div class="block-card-top">';
    html += '    <span class="block-number">Bloco ' + b.block + '</span>';
    html += '    <span class="block-status ' + statusClass + '">' + statusLabel + '</span>';
    html += '  </div>';
    html += '  <p class="block-level">' + escapeHtml(b.level) + '</p>';
    html += '  <h2 class="block-title">' + escapeHtml(b.title) + '</h2>';
    if (isDesign) {
      html += '  <p class="block-subtitle">' + escapeHtml(b.subtitle || '') + '</p>';
    }
    html += '  <p class="block-objective"><span class="block-objective-label">Cenário: </span>' + escapeHtml(b.scenario) + '</p>';
    html += '  <p class="block-focus"><span class="block-objective-label">Foco: </span>' + escapeHtml(b.focus) + '</p>';
    html += '  <div class="block-meta">';
    if (isDesign) {
      html += '    <span class="meta-item"><strong>1</strong> entrega</span>';
      html += '    <span class="meta-dot"></span>';
      html += '    <span class="meta-item"><strong>60</strong> min</span>';
    } else {
      html += '    <span class="meta-item"><strong>' + total + '</strong> desafios</span>';
      html += '    <span class="meta-dot"></span>';
      html += '    <span class="meta-item"><strong>60</strong> min</span>';
    }
    html += '    <span class="meta-dot"></span>';
    html += '    <span class="meta-item">' + escapeHtml(timeInfo) + '</span>';
    html += '  </div>';
    html += '  <div class="block-progress-row">';
    html += '    <div class="block-progress-bar"><div class="block-progress-fill" style="width:' + pct + '%"></div></div>';
    html += '    <span class="block-progress-text">' + (isDesign ? (solved ? 'Entregue' : 'Pendente') : (solved + '/' + total)) + '</span>';
    html += '  </div>';
    html += '  <span class="track-cta">' + (bs.started && !bs.finished ? 'Continuar bloco' : (bs.finished ? 'Rever bloco' : (isDesign ? 'Abrir briefing' : 'Iniciar bloco'))) + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>';
    html += '</button>';
  }
  blocksGrid.innerHTML = html;

  blocksGrid.querySelectorAll('.block-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const blockNum = Number(btn.getAttribute('data-block'));
      onBlockSelected(blockNum);
    });
  });
}

function onBlockSelected(blockNum) {
  const lang = state.lang || 'javascript';
  const bs = ensureBlockState(lang, blockNum);
  state.activeBlock = blockNum;
  saveState();

  if (bs.started && !bs.finished) {
    openActiveBlockModal(lang, blockNum);
    return;
  }
  if (bs.started && bs.finished) {
    openFinishedBlockModal(lang, blockNum);
    return;
  }
  openStartBlockModal(lang, blockNum);
}

function abandonBlock(lang, blockNum) {
  const bs = ensureBlockState(lang, blockNum);
  stopTimer();
  resetBlockState(lang, blockNum);
  state.activeBlock = null;
  saveState();
  renderBlocksScreen();
  showScreen('blocks');
  updateTimerDisplay();
  updateGlobalProgress();
  showToast('Bloco resetado. Você pode iniciar novamente quando quiser.');
  if (lang === 'figma') loadFigmaSubmissions(blockNum);
  else loadRanking();
}

function openStartBlockModal(lang, blockNum) {
  const b = getBlocks(lang).find((x) => x.block === blockNum);
  pendingAction = { type: 'start-block', lang, blockNum };
  modalTitle.textContent = 'Iniciar Bloco ' + blockNum + '?';
  const durationLabel = '<strong>60 minutos</strong>';
  const detail = lang === 'figma'
    ? 'Use o tempo para explorar o briefing, montar os componentes e prototipar no Figma.'
    : 'O tempo será contabilizado para este bloco até você concluir os desafios ou o tempo acabar.';
  modalBody.innerHTML = '<strong>' + escapeHtml(b ? b.title : 'Bloco ' + blockNum) + '</strong><br><br>'
    + 'O cronômetro de ' + durationLabel + ' começará assim que você confirmar. ' + detail;
  modalConfirm.textContent = 'Começar agora';
  modalConfirm.dataset.action = 'start-block';
  showModalNameField(true);
  if (modalReset) { modalReset.hidden = true; modalReset.onclick = null; }
  modalOverlay.hidden = false;
  if (modalPlayerName && !modalPlayerName.value.trim()) modalPlayerName.focus();
  else modalConfirm.focus();
}

function openActiveBlockModal(lang, blockNum) {
  const b = getBlocks(lang).find((x) => x.block === blockNum);
  const bs = ensureBlockState(lang, blockNum);
  pendingAction = { type: 'resume-block', lang, blockNum };
  modalTitle.textContent = 'Bloco ' + blockNum + ' em andamento';
  const progress = lang === 'figma'
    ? (bs.figmaSubmitted ? 'Entrega já enviada.' : 'Entrega ainda não enviada.')
    : (blockSolvedCount(bs) + '/' + blockTotalCount(lang, blockNum) + ' desafios concluídos.');
  modalBody.innerHTML = '<strong>' + escapeHtml(b ? b.title : 'Bloco ' + blockNum) + '</strong><br><br>'
    + progress + ' O cronômetro continua contando.<br><br>'
    + '<span class="modal-muted">Se você desistir, o progresso local e o tempo deste bloco serão resetados.</span>';
  modalConfirm.textContent = 'Continuar bloco';
  modalConfirm.dataset.action = 'resume-block';
  showModalNameField(false);
  if (modalReset) {
    modalReset.hidden = false;
    modalReset.textContent = 'Desistir e resetar';
    modalReset.onclick = () => {
      closeModal();
      abandonBlock(lang, blockNum);
    };
  }
  modalOverlay.hidden = false;
  modalConfirm.focus();
}

function openFinishedBlockModal(lang, blockNum) {
  const b = getBlocks(lang).find((x) => x.block === blockNum);
  const bs = ensureBlockState(lang, blockNum);
  const solved = blockSolvedCount(bs);
  const total = blockTotalCount(lang, blockNum);
  pendingAction = { type: 'review-block', lang, blockNum };
  modalTitle.textContent = 'Bloco ' + blockNum;
  if (lang === 'figma') {
    modalBody.innerHTML = '<strong>' + escapeHtml(b ? b.title : 'Bloco ' + blockNum) + '</strong><br><br>'
      + (bs.figmaSubmitted ? 'Este bloco já tem uma entrega enviada. ' : 'Este bloco foi iniciado e ainda não tem entrega enviada. ')
      + 'Você pode rever o briefing ou resetar o bloco localmente (o cronômetro e o progresso local serão zerados; o link enviado na galeria não é apagado).';
    modalConfirm.textContent = 'Rever briefing';
  } else {
    modalBody.innerHTML = '<strong>' + escapeHtml(b ? b.title : 'Bloco ' + blockNum) + '</strong><br><br>'
      + 'Este bloco já foi iniciado (' + solved + '/' + total + ' desafios concluídos). Você pode rever suas respostas ou resetar o bloco localmente (o cronômetro e o progresso deste bloco serão zerados).';
    modalConfirm.textContent = 'Rever respostas';
  }
  modalConfirm.dataset.action = 'review-block';
  showModalNameField(false);
  if (modalReset) {
    modalReset.hidden = false;
    modalReset.textContent = 'Resetar bloco';
    modalReset.onclick = () => {
      closeModal();
      abandonBlock(lang, blockNum);
    };
  }
  modalOverlay.hidden = false;
  modalConfirm.focus();
}

// ==================== WORKSPACE RENDER ====================
function renderNav() {
  const bs = getActiveBlockState();
  if (!bs) { challengeNav.innerHTML = ''; return; }
  const challenges = getBlockChallenges(bs.lang, bs.block);

  let html = '<div class="nav-block">';
  html += '<div class="nav-block-header">';
  html += '<span>Desafios do bloco</span>';
  html += '<span class="nav-block-count">' + blockSolvedCount(bs) + '/' + challenges.length + '</span>';
  html += '</div>';
  for (const c of challenges) {
    const cs = bs.challenges[c.id];
    const active = c.id === bs.currentChallengeId ? ' active' : '';
    const solved = cs && cs.solved ? ' solved' : '';
    html += '<button class="nav-item' + active + solved + '" data-id="' + escapeHtml(c.id) + '" type="button">';
    html += '<span class="nav-item-status">' + (cs && cs.solved ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i>' : '') + '</span>';
    html += '<span class="nav-item-text">';
    html += '<span class="nav-item-id">' + escapeHtml(c.id) + '</span>';
    html += '<span class="nav-item-title">' + escapeHtml(c.title) + '</span>';
    html += '</span>';
    html += '</button>';
  }
  html += '</div>';
  challengeNav.innerHTML = html;

  challengeNav.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      goToChallenge(id);
    });
  });
}

function goToChallenge(challengeId) {
  const bs = getActiveBlockState();
  if (!bs) return;
  const c = getChallenges(bs.lang).find((x) => x.id === challengeId && x.block === bs.block);
  if (!c) return;
  persistCurrentCode();
  bs.currentChallengeId = challengeId;
  saveState();
  renderChallenge();
  renderNav();
}

function persistCurrentCode() {
  const bs = getActiveBlockState();
  if (!bs || !bs.currentChallengeId) return;
  const cs = bs.challenges[bs.currentChallengeId];
  if (cs) cs.code = editor.value;
}

function renderChallenge() {
  const bs = getActiveBlockState();
  if (!bs) return;
  const c = getChallenges(bs.lang).find((x) => x.id === bs.currentChallengeId && x.block === bs.block);
  if (!c) return;
  const cs = bs.challenges[c.id];
  const track = TRACKS[bs.lang];

  sidebarLangLabel.textContent = track.label;
  sidebarTitle.textContent = 'Bloco ' + bs.block;
  sidebarBlockName.textContent = c.blockTitle;

  challengeBreadcrumb.textContent = 'Bloco ' + c.block + ' · Desafio ' + c.id;
  challengeTitle.textContent = c.title;
  challengeTimeTag.textContent = c.time;
  challengeContext.textContent = c.blockTitle;
  challengeDescription.textContent = c.description;
  challengeExample.textContent = c.example;
  challengeSignature.textContent = c.signature;
  editor.value = cs ? cs.code : c.starterCode;
  editor.placeholder = track.editorPlaceholder;

  if (blockScenario) blockScenario.textContent = c.blockScenario || '';
  if (blockFocus) blockFocus.textContent = c.blockFocus || '';

  updateGutter();
  syncSolvedUI();
  clearResults();
  editorStatus.textContent = '';
  updateGlobalProgress();
}

function syncSolvedUI() {
  const bs = getActiveBlockState();
  if (!bs) return;
  const c = getChallenges(bs.lang).find((x) => x.id === bs.currentChallengeId && x.block === bs.block);
  if (!c) return;
  const cs = bs.challenges[c.id];
  const blockChallenges = getBlockChallenges(bs.lang, bs.block);
  const idx = blockChallenges.findIndex((x) => x.id === c.id);
  const isLast = idx === blockChallenges.length - 1;

  if (cs && cs.solved) {
    challengeStatusTag.textContent = 'Concluído';
    challengeStatusTag.classList.add('solved');
    solvedTime.hidden = false;
    solvedTimeValue.textContent = formatMsLong(cs.solvedAtMs || 0);
    btnNext.hidden = false;
    btnNext.innerHTML = (isLast ? 'Ver resultado do bloco' : 'Próximo desafio') + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
  } else {
    challengeStatusTag.textContent = 'Pendente';
    challengeStatusTag.classList.remove('solved');
    solvedTime.hidden = true;
    btnNext.hidden = true;
  }

  if (bs.finished) {
    editorStatus.textContent = bs.timedOut ? 'Tempo do bloco encerrado. Você pode revisar suas soluções.' : (blockSolvedCount(bs) === blockTotalCount(bs.lang, bs.block) ? 'Bloco concluído.' : '');
  }
}

function updateGutter() {
  const lines = editor.value.split('\n').length;
  let out = '';
  for (let i = 1; i <= lines; i++) out += '<span>' + i + '</span>';
  editorGutter.innerHTML = out;
}

function clearResults() {
  resultsSummary.textContent = 'Execute sua solução para ver os resultados.';
  resultsSummary.className = 'results-summary';
  resultsList.innerHTML = '<div class="results-empty"><p>Nenhum teste executado ainda.</p></div>';
}
// ==================== SCREEN FLOW ====================
function showScreen(name) {
  screenHome.hidden = name !== 'home';
  screenBlocks.hidden = name !== 'blocks';
  screenWorkspace.hidden = name !== 'workspace';
  screenFinish.hidden = name !== 'finish';
}

function closeModal() {
  modalOverlay.hidden = true;
  pendingAction = null;
  if (modalReset) { modalReset.hidden = true; modalReset.onclick = null; }
}

function showModalNameField(show, note) {
  if (modalNameField) modalNameField.hidden = !show;
  if (modalPlayerName) {
    modalPlayerName.value = getPlayerName();
    modalPlayerName.classList.toggle('input-error', false);
  }
  if (modalNameNote) {
    modalNameNote.textContent = note || 'O nome será usado no ranking e na galeria deste bloco.';
    modalNameNote.className = 'modal-field-note';
  }
}

function startBlock(lang, blockNum) {
  ensureBlockState(lang, blockNum);
  resetBlockState(lang, blockNum); // fresh start
  const bs = ensureBlockState(lang, blockNum);
  bs.started = true;
  bs.startTime = Date.now();
  bs.elapsedMs = 0;
  bs.finished = false;
  bs.timedOut = false;
  bs.finishTime = null;
  const first = getBlockChallenges(lang, blockNum)[0];
  bs.currentChallengeId = first ? first.id : null;
  state.lang = lang;
  state.activeBlock = blockNum;
  saveState();
  enterWorkspace(lang, blockNum);
}

function enterWorkspace(lang, blockNum) {
  state.lang = lang;
  state.activeBlock = blockNum;
  ensureBlockState(lang, blockNum);
  saveState();
  showScreen('workspace');

  if (lang === 'figma') {
    if (challengeNav) challengeNav.hidden = true;
    if (designSidebar) designSidebar.hidden = false;
    if (codeWorkspace) codeWorkspace.hidden = true;
    if (designWorkspace) designWorkspace.hidden = false;
    renderFigmaWorkspace(blockNum);
  } else {
    if (challengeNav) challengeNav.hidden = false;
    if (designSidebar) designSidebar.hidden = true;
    if (codeWorkspace) codeWorkspace.hidden = false;
    if (designWorkspace) designWorkspace.hidden = true;
    renderNav();
    renderChallenge();
  }

  updateGlobalProgress();
  startTimer();
  const workspace = document.querySelector('.workspace:not([hidden])');
  if (workspace) workspace.scrollTop = 0;
}

// ==================== FIGMA DELIVERIES / VALIDATION VOTES ====================
const FIGMA_COLLECTION = 'figma_submissions';
const FIGMA_VOTES_KEY = 'code-arena-figma-votes';
let figmaCache = {};
let figmaLoadSeq = 0;

function normalizePlayerKey(name) {
  return String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function normalizeFigmaUrl(raw) {
  const value = String(raw || '').trim();
  if (!value) return null;
  let url;
  try {
    url = new URL(value);
  } catch (e) {
    if (/^https?:\/\//i.test(value)) return null;
    try { url = new URL('https://' + value); } catch (e2) { return null; }
  }
  if (url.protocol !== 'https:') return null;
  const host = url.hostname.toLowerCase();
  if (host !== 'figma.com' && !host.endsWith('.figma.com')) return null;
  return url.href;
}

function getVotedIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(FIGMA_VOTES_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { return []; }
}

function hasVoted(docId) {
  return getVotedIds().indexOf(docId) !== -1;
}

function markVoted(docId) {
  const ids = getVotedIds();
  if (ids.indexOf(docId) === -1) {
    ids.push(docId);
    try { localStorage.setItem(FIGMA_VOTES_KEY, JSON.stringify(ids)); } catch (e) { /* ignore */ }
  }
}

function getOwnSubmission(blockNum, name) {
  const key = normalizePlayerKey(name || getPlayerName());
  if (!key) return null;
  return (figmaCache[blockNum] || []).find((s) => normalizePlayerKey(s.playerName) === key) || null;
}

function renderFigmaWorkspace(blockNum) {
  const bs = getActiveBlockState();
  const b = getFigmaBlock(blockNum);
  if (!bs || !b) return;

  const track = TRACKS.figma;
  sidebarLangLabel.textContent = track.label;
  sidebarTitle.textContent = 'Bloco ' + blockNum;
  sidebarBlockName.textContent = b.title;

  designBreadcrumb.textContent = 'Figma · Bloco ' + blockNum;
  designTitle.textContent = b.title;
  if (designSubtitle) designSubtitle.textContent = b.subtitle;
  if (designLevelTag) {
    designLevelTag.textContent = b.level;
    designLevelTag.title = b.levelNote;
  }
  if (designTimeTag) designTimeTag.textContent = '60 min';

  if (designStatusTag) {
    designStatusTag.classList.remove('solved');
    if (bs.figmaSubmitted) {
      designStatusTag.textContent = 'Entrega enviada';
      designStatusTag.classList.add('solved');
    } else if (bs.finished && bs.timedOut) {
      designStatusTag.textContent = 'Tempo encerrado';
    } else if (bs.finished) {
      designStatusTag.textContent = 'Finalizado';
    } else {
      designStatusTag.textContent = bs.started ? 'Em andamento' : 'Pendente';
    }
  }

  if (designSubmittedTime) {
    const hasTime = bs.figmaSubmitted && bs.figmaSubmittedAt != null;
    designSubmittedTime.hidden = !hasTime;
    if (hasTime) designSubmittedTimeValue.textContent = formatMsLong(bs.figmaSubmittedAt);
  }

  if (designScenario) designScenario.textContent = b.scenario;
  if (designFrame) designFrame.textContent = b.frame;
  if (designChallenge) designChallenge.textContent = b.challenge;
  if (designDeliverables) {
    designDeliverables.innerHTML = b.deliverables.map((d) =>
      '<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>' + escapeHtml(d) + '</span></li>'
    ).join('');
  }
  if (designConstraints) {
    designConstraints.innerHTML = b.constraints.map((c) =>
      '<li><i class="fa-solid fa-lock" aria-hidden="true"></i><span>' + escapeHtml(c) + '</span></li>'
    ).join('');
  }

  if (designDeliveryStatus) {
    designDeliveryStatus.textContent = bs.figmaSubmitted ? 'Enviada' : 'Ainda não enviada';
    designDeliveryStatus.classList.toggle('ok', !!bs.figmaSubmitted);
  }
  if (designCurrentLink) {
    if (bs.figmaUrl) {
      designCurrentLink.hidden = false;
      designCurrentLink.innerHTML = '<span class="design-current-label"><i class="fa-solid fa-link" aria-hidden="true"></i> Link enviado:</span> '
        + '<a href="' + escapeHtml(bs.figmaUrl) + '" target="_blank" rel="noopener noreferrer">Abrir no Figma <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>';
    } else {
      designCurrentLink.hidden = true;
      designCurrentLink.innerHTML = '';
    }
  }

  if (designPlayerName) designPlayerName.value = getPlayerName();
  if (designLinkInput) {
    const own = getOwnSubmission(blockNum);
    designLinkInput.value = bs.figmaUrl || (own ? own.url : '');
  }
  if (designSubmitNote) {
    designSubmitNote.textContent = '';
    designSubmitNote.className = 'figma-submit-note';
  }
}

function figmaItemHtml(item, blockNum) {
  const myKey = normalizePlayerKey(getPlayerName());
  const own = !!myKey && normalizePlayerKey(item.playerName) === myKey;
  const voted = hasVoted(item.id);
  const disabled = voted || own;
  const title = own ? 'Você não pode votar no próprio link.' : (voted ? 'Você já votou neste link.' : 'Validar este link');
  return '<article class="figma-item' + (own ? ' is-own' : '') + '">'
    + '<span class="figma-item-avatar" aria-hidden="true">' + escapeHtml(playerInitials(item.playerName)) + '</span>'
    + '<div class="figma-item-main">'
    +   '<div class="figma-item-top">'
    +     '<span class="figma-item-name">' + escapeHtml(item.playerName) + '</span>'
    +     (own ? '<span class="figma-own-badge">Seu link</span>' : '')
    +   '</div>'
    +   '<a class="figma-item-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">'
    +     '<i class="fa-brands fa-figma" aria-hidden="true"></i> Abrir protótipo '
    +     '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>'
    +   '</a>'
    + '</div>'
    + '<div class="figma-item-votes">'
    +   '<button class="figma-vote-btn' + (voted ? ' is-voted' : '') + '" type="button" data-id="' + escapeHtml(item.id) + '"'
    +     (disabled ? ' disabled' : '') + ' title="' + escapeHtml(title) + '">'
    +     '<i class="fa-solid fa-thumbs-up" aria-hidden="true"></i><span>' + item.votes + '</span>'
    +   '</button>'
    +   '<span class="figma-vote-label">' + (item.votes === 1 ? 'voto' : 'votos') + '</span>'
    + '</div>'
    + '</article>';
}

function renderFigmaSubmissions(blockNum, items) {
  if (!figmaList) return;
  if (!items.length) {
    figmaList.innerHTML = '<div class="figma-empty">'
      + '<i class="fa-regular fa-folder-open" aria-hidden="true"></i>'
      + '<p>Nenhum link enviado para este bloco ainda. Seja o primeiro a entregar.</p>'
      + '</div>';
    return;
  }
  figmaList.innerHTML = items.map((item) => figmaItemHtml(item, blockNum)).join('');
  figmaList.querySelectorAll('.figma-vote-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      voteFigmaSubmission(blockNum, btn.getAttribute('data-id'), btn);
    });
  });
}

async function loadFigmaSubmissions(blockNum) {
  if (!figmaList && !screenWorkspace) return;
  blockNum = Number(blockNum) || 1;
  if (figmaList) {
    figmaList.innerHTML = '<div class="figma-empty"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Carregando entregas...</div>';
  }
  if (figmaNote) figmaNote.textContent = '';

  const db = getDb();
  if (!db) {
    if (figmaList) {
      figmaList.innerHTML = '<div class="figma-empty">'
        + '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>'
        + '<p>Entregas indisponíveis: configure o Firebase em <code>firebase-config.js</code>.</p>'
        + '</div>';
    }
    if (figmaNote) figmaNote.textContent = 'A galeria de links do Figma usa o Firestore e precisa da configuração do Firebase.';
    return;
  }

  const seq = ++figmaLoadSeq;
  try {
    const snap = await db.collection(FIGMA_COLLECTION).where('blockNum', '==', blockNum).get();
    if (seq !== figmaLoadSeq) return;

    const items = [];
    snap.forEach((doc) => {
      const d = doc.data() || {};
      const url = normalizeFigmaUrl(d.url);
      if (!url) return;
      items.push({
        id: doc.id,
        playerName: String(d.playerName || '').trim(),
        url,
        votes: Math.max(0, Number(d.votes || 0)),
        createdAtMs: d.createdAt && typeof d.createdAt.toMillis === 'function' ? d.createdAt.toMillis() : Number.MAX_SAFE_INTEGER,
      });
    });
    items.sort((a, b) => (b.votes - a.votes) || (a.createdAtMs - b.createdAtMs));
    figmaCache[blockNum] = items;
    renderFigmaSubmissions(blockNum, items);

    if (figmaPlayerName && !figmaPlayerName.value) figmaPlayerName.value = getPlayerName();
    const own = getOwnSubmission(blockNum);
    if (figmaLinkInput) figmaLinkInput.value = own ? own.url : '';
  } catch (e) {
    console.error('[figma] load error', e);
    if (figmaList) {
      figmaList.innerHTML = '<div class="figma-empty">'
        + '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>'
        + '<p>Não foi possível carregar as entregas.</p>'
        + '</div>';
    }
    if (figmaNote) {
      figmaNote.textContent = 'Erro: ' + (e.message || e) + ' (confira as regras do Firestore para ' + FIGMA_COLLECTION + ').';
    }
  }
}

async function handleFigmaSubmission(blockNum, nameInput, urlInput, noteEl, buttonEl) {
  blockNum = Number(blockNum) || 1;
  const name = setPlayerName(nameInput ? nameInput.value : getPlayerName());
  refreshNameUI();
  const setNote = (msg, ok) => {
    if (!noteEl) return;
    noteEl.textContent = msg;
    noteEl.className = 'figma-submit-note ' + (ok ? 'ok' : 'err');
  };

  if (name.length < 2) { setNote('Digite um nome com pelo menos 2 caracteres.', false); return; }
  const url = normalizeFigmaUrl(urlInput ? urlInput.value : '');
  if (!url) { setNote('Cole um link válido do Figma (https://www.figma.com/...).', false); return; }

  const db = getDb();
  if (!db) { setNote('Recurso indisponível: configure o Firebase em firebase-config.js.', false); return; }

  if (buttonEl) {
    buttonEl.disabled = true;
    buttonEl.dataset.label = buttonEl.innerHTML;
    buttonEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Salvando...';
  }

  try {
    if (!figmaCache[blockNum]) await loadFigmaSubmissions(blockNum);
    const own = getOwnSubmission(blockNum, name);
    if (own) {
      await db.collection(FIGMA_COLLECTION).doc(own.id).update({ url });
    } else {
      await db.collection(FIGMA_COLLECTION).add({
        playerName: name,
        blockNum,
        url,
        votes: 0,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
    }

    const bs = ensureBlockState('figma', blockNum);
    bs.figmaSubmitted = true;
    bs.figmaUrl = url;
    bs.figmaSubmittedAt = getElapsedMs(bs);
    saveState();

    if (nameInput) nameInput.value = name;
    if (urlInput) urlInput.value = url;

    const successMsg = own
      ? 'Link atualizado na galeria do bloco!'
      : 'Link enviado! Ele já aparece na galeria do bloco.';
    showToast('Entrega do Figma salva!');

    await loadFigmaSubmissions(blockNum);
    renderBlocksScreen();
    if (state.lang === 'figma' && state.activeBlock === blockNum && !screenWorkspace.hidden) {
      renderFigmaWorkspace(blockNum);
    }
    updateGlobalProgress();
    setNote(successMsg, true);
    if (noteEl !== designSubmitNote && designSubmitNote && !designWorkspace.hidden) {
      designSubmitNote.textContent = successMsg;
      designSubmitNote.className = 'figma-submit-note ok';
    }
  } catch (e) {
    console.error('[figma] save error', e);
    setNote('Não foi possível salvar: ' + (e.message || e) + '. Confira as regras do Firestore.', false);
  } finally {
    if (buttonEl) {
      buttonEl.disabled = false;
      buttonEl.innerHTML = buttonEl.dataset.label || 'Salvar link';
    }
  }
}

async function voteFigmaSubmission(blockNum, docId, buttonEl) {
  const item = (figmaCache[blockNum] || []).find((s) => s.id === docId);
  const myKey = normalizePlayerKey(getPlayerName());
  if (myKey && item && normalizePlayerKey(item.playerName) === myKey) {
    showToast('Você não pode votar no próprio link.');
    return;
  }
  if (hasVoted(docId)) {
    showToast('Você já votou neste link.');
    return;
  }

  const db = getDb();
  if (!db) { showToast('Votação indisponível: configure o Firebase.'); return; }

  if (buttonEl) {
    buttonEl.disabled = true;
    buttonEl.classList.add('is-loading');
  }
  try {
    const ref = db.collection(FIGMA_COLLECTION).doc(docId);
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) throw new Error('Link não encontrado.');
      const votes = Number((snap.data() || {}).votes || 0);
      tx.update(ref, { votes: votes + 1 });
    });
    markVoted(docId);
    showToast('Voto de validação registrado!');
    await loadFigmaSubmissions(blockNum);
  } catch (e) {
    console.error('[figma] vote error', e);
    showToast('Não foi possível votar: ' + (e.message || e));
    if (buttonEl) {
      buttonEl.disabled = false;
      buttonEl.classList.remove('is-loading');
    }
  }
}

function showFinishScreen(timedOut) {
  const bs = getActiveBlockState();
  if (!bs) return;
  const isDesign = bs.lang === 'figma';
  const solved = blockSolvedCount(bs);
  const total = blockTotalCount(bs.lang, bs.block);
  const elapsed = bs.elapsedMs || getElapsedMs(bs);
  const remaining = Math.max(0, getDurationMs(bs.lang) - elapsed);
  const blockMeta = getBlocks(bs.lang).find((b) => b.block === bs.block);
  const minutes = Math.round(getDurationMs(bs.lang) / 60000);

  finishEyebrow.textContent = 'Bloco ' + bs.block + ' · ' + (TRACKS[bs.lang] ? TRACKS[bs.lang].label : bs.lang);

  if (isDesign) {
    const delivered = !!bs.figmaSubmitted;
    if (timedOut) {
      finishTitle.textContent = 'Tempo encerrado';
      finishLead.textContent = 'O cronômetro de ' + minutes + ' minutos deste bloco de design chegou ao fim. Você ainda pode enviar ou revisar o link do Figma.';
    } else if (delivered) {
      finishTitle.textContent = 'Entrega registrada!';
      finishLead.textContent = 'Seu protótipo do bloco "' + (blockMeta ? blockMeta.title : bs.block) + '" está na galeria e já pode receber votos de validação.';
    } else {
      finishTitle.textContent = 'Sessão de design encerrada';
      finishLead.textContent = 'Você encerrou o bloco "' + (blockMeta ? blockMeta.title : bs.block) + '" sem enviar o link do Figma. Volte ao briefing para enviar sua entrega.';
    }
    if (finishSolvedLabel) finishSolvedLabel.textContent = 'Entrega do Figma';
    finishSolved.textContent = delivered ? 'Enviada' : 'Pendente';
  } else {
    if (timedOut) {
      finishTitle.textContent = 'Tempo encerrado';
      finishLead.textContent = 'O cronômetro de ' + minutes + ' minutos deste bloco chegou ao fim. Você pode rever suas respostas ou voltar para escolher outro bloco.';
    } else if (solved === total) {
      finishTitle.textContent = 'Bloco concluído!';
      finishLead.textContent = 'Você resolveu todos os desafios do bloco "' + (blockMeta ? blockMeta.title : bs.block) + '". Confira seu desempenho.';
    } else {
      finishTitle.textContent = 'Sessão do bloco';
      finishLead.textContent = 'Confira seu desempenho neste bloco.';
    }
    if (finishSolvedLabel) finishSolvedLabel.textContent = 'Desafios resolvidos';
    finishSolved.textContent = solved + '/' + total;
  }

  finishTime.textContent = formatMsLong(elapsed);
  finishRemaining.textContent = formatMsLong(remaining);

  if (finishSaveBox) finishSaveBox.hidden = isDesign;
  if (btnFinishReview) {
    btnFinishReview.innerHTML = isDesign
      ? '<i class="fa-solid fa-file-lines" aria-hidden="true"></i> Rever briefing'
      : '<i class="fa-solid fa-eye" aria-hidden="true"></i> Rever desafios';
  }

  refreshNameUI();
  if (saveResultNote && !isDesign) {
    if (isFirebaseConfigured()) {
      saveResultNote.textContent = 'Informe seu nome para salvar seu tempo neste bloco.';
    } else {
      saveResultNote.textContent = 'Ranking indisponível: configure o Firebase em firebase-config.js para salvar resultados no Firestore.';
    }
    saveResultNote.className = 'finish-save-note';
  }
  if (btnSaveResult && !isDesign) { btnSaveResult.disabled = false; btnSaveResult.textContent = 'Salvar resultado'; }
  showScreen('finish');
}

function goHome() {
  if (!screenWorkspace.hidden) {
    persistCurrentCode();
    const bs = getActiveBlockState();
    if (bs && bs.started && !bs.finished) bs.elapsedMs = getElapsedMs(bs);
    saveState();
  }
  stopTimer();
  state.activeBlock = null;
  showScreen('home');
  updateTimerDisplay();
  updateGlobalProgress();
}

function goBlocks() {
  if (!screenWorkspace.hidden) {
    persistCurrentCode();
    const bs = getActiveBlockState();
    if (bs && bs.started && !bs.finished) bs.elapsedMs = getElapsedMs(bs);
    saveState();
  }
  stopTimer();
  state.activeBlock = null;
  saveState();
  renderBlocksScreen();
  showScreen('blocks');
  updateTimerDisplay();
  updateGlobalProgress();
  if (state.lang === 'figma') {
    loadFigmaSubmissions(Number(figmaBlockSelect ? figmaBlockSelect.value : 1) || 1);
  } else {
    if (rankingBlockSelect) rankingBlockSelect.value = '1';
    loadRanking();
  }
}

// ==================== EVENTS ====================
function selectLanguage(lang) {
  state.lang = lang;
  saveState();
  renderBlocksScreen();
  showScreen('blocks');
  updateGlobalProgress();
  if (lang === 'figma') {
    if (figmaBlockSelect) figmaBlockSelect.value = '1';
    loadFigmaSubmissions(1);
  } else {
    if (rankingBlockSelect) rankingBlockSelect.value = String(state.activeBlock || 1);
    loadRanking();
  }
}

chooseJs.addEventListener('click', () => selectLanguage('javascript'));
choosePy.addEventListener('click', () => selectLanguage('python'));
if (chooseFigma) chooseFigma.addEventListener('click', () => selectLanguage('figma'));

btnBackHome.addEventListener('click', goHome);
btnBackBlocks.addEventListener('click', goBlocks);
if (btnResetBlock) {
  btnResetBlock.addEventListener('click', () => {
    const bs = getActiveBlockState();
    if (!bs) return;
    if (bs.finished) openFinishedBlockModal(bs.lang, bs.block);
    else openActiveBlockModal(bs.lang, bs.block);
  });
}

modalCancel.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

modalConfirm.addEventListener('click', () => {
  const action = modalConfirm.dataset.action;
  const payload = pendingAction;
  if (action === 'start-block' && payload && payload.type === 'start-block') {
    const name = String(modalPlayerName ? modalPlayerName.value : '').trim();
    if (name.length < 2) {
      if (modalNameNote) {
        modalNameNote.textContent = 'Digite seu nome (mínimo 2 caracteres) para iniciar o bloco.';
        modalNameNote.className = 'modal-field-note err';
      }
      if (modalPlayerName) { modalPlayerName.classList.add('input-error'); modalPlayerName.focus(); }
      return;
    }
    setPlayerName(name);
    closeModal();
    startBlock(payload.lang, payload.blockNum);
    return;
  }
  closeModal();
  if (action === 'review-block' && payload && payload.type === 'review-block') {
    enterWorkspace(payload.lang, payload.blockNum);
  } else if (action === 'resume-block' && payload && payload.type === 'resume-block') {
    enterWorkspace(payload.lang, payload.blockNum);
  }
});

brandHome.addEventListener('click', () => {
  if (!screenWorkspace.hidden) {
    persistCurrentCode();
    const bs = getActiveBlockState();
    if (bs && bs.started && !bs.finished) bs.elapsedMs = getElapsedMs(bs);
    saveState();
  }
  goHome();
});
brandHome.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); brandHome.click(); }
});

btnRun.addEventListener('click', runTests);

btnReset.addEventListener('click', () => {
  const bs = getActiveBlockState();
  if (!bs) return;
  const c = getChallenges(bs.lang).find((x) => x.id === bs.currentChallengeId && x.block === bs.block);
  if (!c) return;
  if (editor.value !== c.starterCode) {
    editor.value = c.starterCode;
    bs.challenges[c.id].code = c.starterCode;
    saveState();
    updateGutter();
    editorStatus.textContent = 'Código restaurado.';
    clearResults();
  }
});

btnNext.addEventListener('click', () => {
  const bs = getActiveBlockState();
  if (!bs) return;
  persistCurrentCode();
  saveState();
  const blockChallenges = getBlockChallenges(bs.lang, bs.block);
  const idx = blockChallenges.findIndex((x) => x.id === bs.currentChallengeId);
  if (idx < blockChallenges.length - 1) {
    goToChallenge(blockChallenges[idx + 1].id);
  } else {
    if (blockSolvedCount(bs) === blockTotalCount(bs.lang, bs.block) && !bs.finished) {
      bs.finished = true;
      bs.timedOut = false;
      bs.elapsedMs = getElapsedMs(bs);
      bs.finishTime = Date.now();
      saveState();
      stopTimer();
      updateTimerDisplay();
    }
    if (bs.finished) {
      showFinishScreen(!!bs.timedOut);
    } else {
      showFinishScreen(false);
    }
  }
});

btnFinishReview.addEventListener('click', () => {
  const bs = getActiveBlockState();
  if (bs && bs.lang === 'figma') {
    enterWorkspace('figma', bs.block);
    return;
  }
  showScreen('workspace');
  renderNav();
  renderChallenge();
  updateGlobalProgress();
  updateTimerDisplay();
});

btnFinishBlocks.addEventListener('click', () => { goBlocks(); });
btnFinishHome.addEventListener('click', () => { goHome(); });

if (btnRefreshRanking) btnRefreshRanking.addEventListener('click', loadRanking);
if (rankingBlockSelect) rankingBlockSelect.addEventListener('change', loadRanking);
if (figmaBlockSelect) {
  figmaBlockSelect.addEventListener('change', () => {
    loadFigmaSubmissions(Number(figmaBlockSelect.value) || 1);
  });
}
if (btnRefreshFigma) {
  btnRefreshFigma.addEventListener('click', () => {
    loadFigmaSubmissions(Number(figmaBlockSelect ? figmaBlockSelect.value : 1) || 1);
  });
}
if (figmaSubmitForm) {
  figmaSubmitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const blockNum = Number(figmaBlockSelect ? figmaBlockSelect.value : 1) || 1;
    const btn = figmaSubmitForm.querySelector('button[type="submit"]');
    handleFigmaSubmission(blockNum, figmaPlayerName, figmaLinkInput, figmaSubmitNote, btn);
  });
}
if (designSubmitForm) {
  designSubmitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const blockNum = state.activeBlock || 1;
    const btn = designSubmitForm.querySelector('button[type="submit"]');
    handleFigmaSubmission(blockNum, designPlayerName, designLinkInput, designSubmitNote, btn);
  });
}
if (btnDesignGallery) btnDesignGallery.addEventListener('click', () => { goBlocks(); });
if (btnDesignFinish) {
  btnDesignFinish.addEventListener('click', () => {
    const bs = getActiveBlockState();
    if (!bs) return;
    bs.finished = true;
    bs.timedOut = false;
    bs.finishTime = Date.now();
    bs.elapsedMs = getElapsedMs(bs);
    saveState();
    stopTimer();
    updateTimerDisplay();
    showFinishScreen(false);
  });
}
if (btnSaveResult) btnSaveResult.addEventListener('click', saveBlockResult);
if (playerNameInput) playerNameInput.addEventListener('input', () => {
  if (saveResultNote) { saveResultNote.textContent = 'Informe seu nome para salvar seu tempo neste bloco.'; saveResultNote.className = 'finish-save-note'; }
  if (btnSaveResult) { btnSaveResult.disabled = false; btnSaveResult.textContent = 'Salvar resultado'; }
});

editor.addEventListener('input', () => {
  updateGutter();
  clearTimeout(editor._saveT);
  editor._saveT = setTimeout(() => {
    persistCurrentCode();
    saveState();
  }, 400);
});

editor.addEventListener('scroll', () => {
  editorGutter.scrollTop = editor.scrollTop;
});

editor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const value = editor.value;
    editor.value = value.substring(0, start) + '  ' + value.substring(end);
    editor.selectionStart = editor.selectionEnd = start + 2;
    updateGutter();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runTests();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalOverlay.hidden) closeModal();
});

// ==================== INIT ====================
// ==================== PLAYER / RANKING (Firestore) ====================
const PLAYER_NAME_KEY = 'code-arena-player-name';

function getPlayerName() {
  try { return localStorage.getItem(PLAYER_NAME_KEY) || ''; } catch (e) { return ''; }
}
function setPlayerName(name) {
  const clean = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  try {
    if (clean) localStorage.setItem(PLAYER_NAME_KEY, clean);
    else localStorage.removeItem(PLAYER_NAME_KEY);
  } catch (e) {}
  return clean;
}

function refreshNameUI() {
  const name = getPlayerName();
  if (playerNameInput && !playerNameInput.value) playerNameInput.value = name;
  if (modalPlayerName && !modalPlayerName.value) modalPlayerName.value = name;
}

let _db = null;
let _firebaseInitTried = false;

function isFirebaseConfigured() {
  const cfg = window.FIREBASE_CONFIG || {};
  return !!(cfg.apiKey && cfg.projectId && cfg.appId);
}

function getDb() {
  if (_db) return _db;
  if (_firebaseInitTried) return null;
  _firebaseInitTried = true;
  if (!isFirebaseConfigured()) return null;
  if (typeof firebase === 'undefined') {
    console.warn('[firebase] SDK não carregado.');
    return null;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(window.FIREBASE_CONFIG);
    }
    _db = firebase.firestore();
    return _db;
  } catch (e) {
    console.error('[firebase] Erro ao inicializar:', e);
    return null;
  }
}

async function saveBlockResult() {
  const bs = getActiveBlockState();
  if (!bs) return;
  const name = setPlayerName(playerNameInput ? playerNameInput.value : getPlayerName());
  refreshNameUI();
  if (name.length < 2) {
    if (saveResultNote) { saveResultNote.textContent = 'Digite um nome com pelo menos 2 caracteres.'; saveResultNote.className = 'finish-save-note err'; }
    return;
  }

  const db = getDb();
  if (!db) {
    if (saveResultNote) {
      saveResultNote.textContent = 'Ranking indisponível: configure o Firebase em firebase-config.js (apiKey, projectId, appId).';
      saveResultNote.className = 'finish-save-note err';
    }
    return;
  }

  const payload = {
    playerName: name,
    lang: bs.lang,
    blockNum: bs.block,
    solved: blockSolvedCount(bs),
    total: blockTotalCount(bs.lang, bs.block),
    timeMs: Math.round(bs.elapsedMs || getElapsedMs(bs)),
    completed: blockSolvedCount(bs) === blockTotalCount(bs.lang, bs.block),
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
  };

  if (btnSaveResult) { btnSaveResult.disabled = true; btnSaveResult.textContent = 'Salvando...'; }
  try {
    await db.collection('block_results').add(payload);
    if (saveResultNote) { saveResultNote.textContent = 'Resultado salvo no ranking!'; saveResultNote.className = 'finish-save-note ok'; }
    if (btnSaveResult) btnSaveResult.textContent = 'Salvo';
    loadRanking();
  } catch (e) {
    console.error('[ranking] save error', e);
    if (saveResultNote) { saveResultNote.textContent = 'Não foi possível salvar: ' + (e.message || e); saveResultNote.className = 'finish-save-note err'; }
    if (btnSaveResult) { btnSaveResult.disabled = false; btnSaveResult.textContent = 'Salvar resultado'; }
  }
}

function compareRankingRows(a, b) {
  // Best: more solved, completed, lower time, earlier createdAt
  if (b.solved !== a.solved) return b.solved - a.solved;
  if ((b.completed ? 1 : 0) !== (a.completed ? 1 : 0)) return (b.completed ? 1 : 0) - (a.completed ? 1 : 0);
  if (a.timeMs !== b.timeMs) return a.timeMs - b.timeMs;
  const ta = a.createdAtMs || Number.MAX_SAFE_INTEGER;
  const tb = b.createdAtMs || Number.MAX_SAFE_INTEGER;
  return ta - tb;
}

function playerInitials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

function rankingRankHtml(idx) {
  if (idx === 0) return '<span class="rank-medal gold" title="1º lugar"><i class="fa-solid fa-trophy"></i></span>';
  if (idx === 1) return '<span class="rank-medal silver" title="2º lugar"><i class="fa-solid fa-medal"></i></span>';
  if (idx === 2) return '<span class="rank-medal bronze" title="3º lugar"><i class="fa-solid fa-medal"></i></span>';
  return '<span class="rank-number">' + (idx + 1) + 'º</span>';
}

function rankingStatusHtml(completed) {
  return completed
    ? '<span class="rank-pill ok"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Concluído</span>'
    : '<span class="rank-pill"><i class="fa-solid fa-hourglass-half" aria-hidden="true"></i> Parcial</span>';
}

function resetRankingSummary() {
  if (rankingCompetitors) rankingCompetitors.textContent = '0';
  if (rankingBestTime) rankingBestTime.textContent = '--';
  if (rankingFinished) rankingFinished.textContent = '0';
  if (rankingPodium) { rankingPodium.hidden = true; rankingPodium.innerHTML = ''; }
}

function renderRankingPodium(items) {
  if (!rankingPodium) return;
  if (!items.length) { rankingPodium.hidden = true; rankingPodium.innerHTML = ''; return; }
  rankingPodium.hidden = false;
  rankingPodium.innerHTML = items.slice(0, 3).map((item, idx) => {
    const place = idx + 1;
    const icon = place === 1 ? 'fa-trophy' : 'fa-medal';
    return '<article class="podium-card podium-' + place + '">'
      + '<div class="podium-place"><i class="fa-solid ' + icon + '" aria-hidden="true"></i> ' + place + 'º lugar</div>'
      + '<div class="podium-avatar" aria-hidden="true">' + escapeHtml(playerInitials(item.playerName)) + '</div>'
      + '<div class="podium-name">' + escapeHtml(item.playerName) + '</div>'
      + '<div class="podium-time"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ' + escapeHtml(formatMsLong(item.timeMs)) + '</div>'
      + '<div class="podium-detail">' + item.solved + '/' + item.total + ' desafios · ' + (item.completed ? 'Concluído' : 'Parcial') + '</div>'
      + '</article>';
  }).join('');
}

function renderRankingSummary(items) {
  if (rankingCompetitors) rankingCompetitors.textContent = String(items.length);
  if (rankingFinished) rankingFinished.textContent = String(items.filter((item) => item.completed).length);
  const completed = items.filter((item) => item.completed).slice().sort((a, b) => a.timeMs - b.timeMs);
  const best = completed[0] || items[0];
  if (rankingBestTime) rankingBestTime.textContent = best ? formatMsLong(best.timeMs) : '--';
  renderRankingPodium(items);
}

async function loadRanking() {
  if (!rankingBody) return;
  const lang = state.lang || 'javascript';
  const blockNum = Number(rankingBlockSelect ? rankingBlockSelect.value : 1) || 1;
  const track = TRACKS[lang];
  if (rankingTitle) rankingTitle.textContent = 'Melhores tempos · Bloco ' + blockNum;
  if (rankingLead) {
    rankingLead.textContent = 'Competidores de ' + (track ? track.label : lang) + ' no Bloco ' + blockNum
      + ' (melhor tentativa por jogador). Conclua o bloco para registrar seu tempo.';
  }
  rankingBody.innerHTML = '<tr><td colspan="5" class="ranking-empty"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Carregando ranking...</td></tr>';
  resetRankingSummary();
  if (rankingNote) rankingNote.textContent = '';

  const db = getDb();
  if (!db) {
    rankingBody.innerHTML = '<tr><td colspan="5" class="ranking-empty"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Ranking indisponível: configure o Firebase em <code>firebase-config.js</code>.</td></tr>';
    if (rankingNote) rankingNote.textContent = 'A plataforma funciona no GitHub Pages, mas o ranking precisa do Firestore configurado.';
    return;
  }

  try {
    const snap = await db.collection('block_results')
      .where('lang', '==', lang)
      .where('blockNum', '==', blockNum)
      .get();

    const rows = [];
    snap.forEach((doc) => {
      const d = doc.data() || {};
      rows.push({
        playerName: String(d.playerName || '').trim(),
        solved: Number(d.solved || 0),
        total: Number(d.total || 0),
        timeMs: Number(d.timeMs || 0),
        completed: !!d.completed,
        createdAtMs: d.createdAt && typeof d.createdAt.toMillis === 'function' ? d.createdAt.toMillis() : Number.MAX_SAFE_INTEGER,
      });
    });

    // Keep the best result per player.
    rows.sort(compareRankingRows);
    const bestByPlayer = new Map();
    for (const r of rows) {
      const key = r.playerName.toLowerCase();
      if (!key) continue;
      if (!bestByPlayer.has(key)) bestByPlayer.set(key, r);
    }
    const bestResults = Array.from(bestByPlayer.values());
    const items = bestResults.slice(0, 50);
    renderRankingSummary(bestResults);

    if (!items.length) {
      rankingBody.innerHTML = '<tr><td colspan="5" class="ranking-empty"><i class="fa-solid fa-inbox" aria-hidden="true"></i> Nenhum resultado registrado para este bloco ainda.</td></tr>';
      return;
    }

    rankingBody.innerHTML = items.map((item, idx) => {
      const time = formatMsLong(item.timeMs);
      return '<tr>'
        + '<td class="rank-pos">' + rankingRankHtml(idx) + '</td>'
        + '<td class="rank-name"><span class="rank-avatar" aria-hidden="true">' + escapeHtml(playerInitials(item.playerName)) + '</span>' + escapeHtml(item.playerName) + '</td>'
        + '<td class="rank-solved"><i class="fa-solid fa-list-check" aria-hidden="true"></i> ' + item.solved + '/' + item.total + '</td>'
        + '<td class="rank-time"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ' + escapeHtml(time) + '</td>'
        + '<td>' + rankingStatusHtml(item.completed) + '</td>'
        + '</tr>';
    }).join('');
  } catch (e) {
    console.error('[ranking] load error', e);
    rankingBody.innerHTML = '<tr><td colspan="5" class="ranking-empty"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Não foi possível carregar o ranking.</td></tr>';
    const msg = (e && e.message) ? e.message : String(e);
    if (rankingNote) rankingNote.textContent = 'Erro: ' + msg + ' (confira a config do Firebase, as regras do Firestore e a conexão).';
  }
}

function init() {
  loadState();
  refreshNameUI();

  if (state.lang && state.activeBlock) {
    const bs = getActiveBlockState();
    if (bs && bs.started && !bs.finished) {
      if (getRemainingMs(bs) <= 0) {
        bs.elapsedMs = getDurationMs(bs.lang);
        bs.finished = true;
        bs.timedOut = true;
        saveState();
        renderBlocksScreen();
        showFinishScreen(true);
      } else {
        enterWorkspace(state.lang, state.activeBlock);
        return;
      }
    } else if (bs && bs.finished) {
      enterWorkspace(state.lang, state.activeBlock);
      showFinishScreen(!!bs.timedOut);
      return;
    } else {
      renderBlocksScreen();
      showScreen('blocks');
    }
  } else if (state.lang) {
    renderBlocksScreen();
    showScreen('blocks');
  } else {
    showScreen('home');
  }

  updateTimerDisplay();
  updateGlobalProgress();
  if (state.lang === 'figma') {
    if (figmaBlockSelect) figmaBlockSelect.value = String(state.activeBlock || 1);
    loadFigmaSubmissions(Number(figmaBlockSelect ? figmaBlockSelect.value : 1) || 1);
  } else if (state.lang) {
    if (rankingBlockSelect) rankingBlockSelect.value = String(state.activeBlock || 1);
    loadRanking();
  }
}

init();
