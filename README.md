# Escolha de Aulas em Outra Escola -- CRE Mafra

Sistema web para o processo de escolha de aulas em outra unidade escolar, destinado aos professores efetivos da Coordenadoria Regional de Educacao de Mafra (SED/SC) -- Ano Letivo 2027.

## O que faz

O sistema permite que professores efetivos consultem vagas disponiveis em outras escolas da regiao e enviem solicitacoes para:

1. **Completar** a carga horaria -- quando a escola de lotacao nao dispoe de aulas suficientes
2. **Ampliar** a carga horaria -- quando o professor busca assumir uma jornada maior
3. **Aulas complementares** -- quando a carga horaria ja esta completa e o professor assume aulas adicionais

### Fluxo do sistema

1. O professor preenche seus dados pessoais e funcionais (nome, CPF, matricula, disciplina, escola de lotacao, etc.)
2. O sistema verifica a elegibilidade com base na carga horaria e numero de aulas
3. Sao exibidas as vagas disponiveis na disciplina do professor, em escolas diferentes da sua lotacao
4. O professor seleciona as vagas desejadas, define a prioridade de cada uma e envia a solicitacao
5. Os dados sao enviados para uma planilha Google Sheets via Google Apps Script
6. Um comprovante de solicitacao e gerado com numero de protocolo para impressao/PDF

### Criterio de prioridade

Quando mais de um professor solicitar a mesma vaga, tem prioridade aquele com **mais tempo de servico no Magisterio Publico Estadual**, conforme a LC no 668/2015.

## Estrutura do projeto

```
index.html                  Pagina de inscricoes encerradas (redirecionamento principal)
202614121501.html            Formulario completo de escolha de aulas
css/
  style.css                 Estilos do formulario principal
  encerrado.css             Estilos das paginas de inscricoes encerradas
js/
  data.js                   Dados das escolas, vagas disponiveis e limites de carga horaria
  app.js                    Logica da aplicacao (periodo, validacao, envio, comprovante)
fim/
  index.html                Pagina de inscricoes encerradas (copia na subpasta)
docs/
  favicon-sc.png            Favicon do Estado de SC
  logo_cre_mafra.svg        Logo da CRE Mafra
  tabela.jpg                Imagem com tabela de situacoes
  oficio-circular-14-2026.pdf   Oficio Circular no 14/2026/SED
  lc-668-2015.pdf           LC no 668/2015
  lei-6844-1986-estatuto-magisterio.pdf  Estatuto do Magisterio (Lei 6.844/1986)
  vagas-*.pdf               Quadros de vagas por escola (PDFs)
```

## Como fazer funcionar

### 1. Publicar o site

O projeto e composto por paginas estaticas (HTML, CSS, JS). Pode ser hospedado em qualquer servico:

- **GitHub Pages** -- faca push do repositorio e ative nas configuracoes do repo (Settings > Pages > Branch: main)
- **Qualquer servidor web** -- basta copiar todos os arquivos mantendo a estrutura de pastas

> **Importante:** como o CSS e JavaScript estao em arquivos separados (`css/` e `js/`), mantenha a estrutura de diretórios ao publicar.

### 2. Criar a planilha no Google Sheets

1. Acesse [Google Sheets](https://sheets.google.com) e crie uma nova planilha
2. Renomeie a aba para o nome que preferir (ex.: "Solicitacoes")
3. A planilha recebera os dados automaticamente com os seguintes cabecalhos (colunas A ate V):

| Coluna | Campo |
|--------|-------|
| A | Timestamp |
| B | Nome |
| C | CPF |
| D | Matricula |
| E | Objetivo |
| F | CH Atual |
| G | CH Desejada |
| H | Aulas |
| I | Manha |
| J | Tarde |
| K | Noite |
| L | Disciplina |
| M | Escola |
| N | Tempo Servico |
| O | Telefone |
| P | Email |
| Q | Escola Vaga |
| R | Codigo |
| S | Prioridade |
| T | Disc. Vaga |
| U | Aulas Vaga |
| V | Obs |

### 3. Instalar o script no Google Apps Script

#### 3.1 Abrir o editor de scripts

1. Na planilha criada, va em **Extensoes > Apps Script**
2. O editor de scripts sera aberto em uma nova aba

#### 3.2 Colar o codigo

1. Apague todo o conteudo do arquivo `Codigo.gs` que aparece no editor
2. Cole o seguinte codigo:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  var agora = new Date().toLocaleString("pt-BR", {timeZone: "America/Sao_Paulo"});

  var objLabels = {
    completar: "Completar CH",
    ampliar: "Ampliar CH",
    complementar: "Aulas complementares"
  };

  data.vagas.forEach(function(vaga, i) {
    sheet.appendRow([
      agora,                                        // A: Timestamp
      data.nome,                                    // B: Nome
      "'" + data.cpf,                               // C: CPF
      "'" + data.matricula,                         // D: Matricula
      objLabels[data.situacao] || data.situacao,    // E: Objetivo
      data.jornada + "h",                           // F: CH Atual
      data.chDesejada ? data.chDesejada + "h" : "", // G: CH Desejada
      data.aulasAtuais,                             // H: Aulas
      data.aulasManha,                              // I: Manha
      data.aulasTarde,                              // J: Tarde
      data.aulasNoite,                              // K: Noite
      data.disciplina,                              // L: Disciplina
      data.escola,                                  // M: Escola
      data.tempoRede + " anos",                     // N: Tempo Servico
      data.telefone,                                // O: Telefone
      data.email,                                   // P: Email
      vaga.escolaVaga,                              // Q: Escola Vaga
      vaga.codigoVaga,                              // R: Codigo
      vaga.prioridade || (i + 1),                   // S: Prioridade
      vaga.disciplinaVaga,                          // T: Disc. Vaga
      vaga.aulasVaga + " h/a",                      // U: Aulas Vaga
      vaga.obsVaga                                  // V: Obs
    ]);
  });

  return ContentService
    .createTextOutput(JSON.stringify({status: "ok"}))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatarPlanilha() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var cabecalhos = [
    "Timestamp", "Nome", "CPF", "Matricula", "Objetivo",
    "CH Atual", "CH Desejada", "Aulas", "Manha", "Tarde",
    "Noite", "Disciplina", "Escola", "Tempo Servico", "Telefone",
    "Email", "Escola Vaga", "Codigo", "Prioridade", "Disc. Vaga",
    "Aulas Vaga", "Obs"
  ];

  var maxCols = cabecalhos.length;
  var headerRange = sheet.getRange(1, 1, 1, maxCols);

  headerRange.setValues([cabecalhos]);

  headerRange
    .setBackground("#006633")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setFontFamily("Arial")
    .setFontSize(10)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setBorder(null, null, true, null, null, null, "#D32F2F", SpreadsheetApp.BorderStyle.SOLID_THICK);

  sheet.setRowHeight(1, 38);
  sheet.setFrozenRows(1);

  var bandings = sheet.getBandings();
  for (var i = 0; i < bandings.length; i++) {
    bandings[i].remove();
  }

  var bandingRange = sheet.getRange(1, 1, 500, maxCols);
  var banding = bandingRange.applyRowBanding();
  banding
    .setHeaderRowColor("#006633")
    .setFirstRowColor("#FFFFFF")
    .setSecondRowColor("#F1F8F4");

  sheet.getRange(2, 1, 499, maxCols)
    .setFontFamily("Arial")
    .setFontSize(10)
    .setFontColor("#1F2937")
    .setVerticalAlignment("middle");

  sheet.getRange(2, 19, 499, 1).setHorizontalAlignment("center");

  for (var col = 1; col <= maxCols; col++) {
    sheet.autoResizeColumn(col);
    sheet.setColumnWidth(col, sheet.getColumnWidth(col) + 28);
  }
}
```

3. Clique em **Salvar** (icone de disquete ou Ctrl+S)
4. Nomeie o projeto como preferir (ex.: "DH - Recebimento de Solicitacoes")

#### 3.3 Formatar a planilha (opcional)

1. No editor de scripts, selecione a funcao `formatarPlanilha` no menu dropdown ao lado do botao de executar
2. Clique em **Executar**
3. Na primeira execucao, sera solicitada autorizacao -- clique em **Revisar permissoes**, escolha sua conta Google e clique em **Permitir**
4. A planilha sera formatada com cabecalhos, cores institucionais e efeito zebra

#### 3.4 Implantar como aplicativo web

1. No editor de scripts, clique em **Implantar > Nova implantacao**
2. Clique no icone de engrenagem ao lado de "Selecionar tipo" e escolha **Aplicativo da Web**
3. Preencha:
   - **Descricao:** qualquer texto (ex.: "Recebimento de solicitacoes DH")
   - **Executar como:** Eu mesmo (seu email)
   - **Quem tem acesso:** Qualquer pessoa
4. Clique em **Implantar**
5. Na primeira vez, sera pedida autorizacao novamente -- autorize
6. **Copie a URL** que sera exibida (comeca com `https://script.google.com/macros/s/...`)

#### 3.5 Configurar a URL no site

1. Abra o arquivo `js/app.js`
2. Procure a linha que contem `GOOGLE_SCRIPT_URL`:

```javascript
var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/.../exec";
```

3. Substitua a URL entre aspas pela URL copiada na etapa anterior
4. Salve o arquivo e faca o deploy novamente

### 4. Atualizar o quadro de vagas

As vagas estao definidas no arquivo `js/data.js`, dentro do array `ESCOLAS`. Cada escola segue o formato:

```javascript
{
  nome: "Nome da Escola",
  codigo: "SISGESC",
  pesquisa: "SISGESC-NOME DA ESCOLA EM MAIUSCULO",
  municipio: "Municipio",
  vagas: [
    { cod: "codigo_vaga", disciplina: "COD-SIGLA-Nome da Disciplina", aulas: 10, obs: "Observacoes" }
  ]
}
```

Para adicionar ou remover vagas, edite o array `ESCOLAS` no arquivo `js/data.js`. A lista de escolas de lotacao (`ESCOLAS_LOTACAO`) e os limites de carga horaria (`LIMITES`) tambem estao nesse arquivo.

### 5. Configurar o periodo do formulario

O formulario so fica disponivel dentro de um periodo especifico. Para alterar as datas, edite as constantes `FORM_INICIO` e `FORM_FIM` no inicio do arquivo `js/app.js`:

```javascript
var FORM_INICIO = Date.UTC(2026, 11, 10, 16, 0, 0); // 10/12/2026 13:00 BRT
var FORM_FIM    = Date.UTC(2026, 11, 14, 18, 0, 0); // 14/12/2026 15:00 BRT
```

> **Atencao:** em JavaScript, os meses sao indexados a partir de 0 (janeiro = 0, dezembro = 11).

## Legislacao de referencia

- **LC no 668/2015** -- Quadro de Pessoal do Magisterio Publico Estadual (jornada, aulas complementares, gratificacoes)
- **Lei no 6.844/1986** -- Estatuto do Magisterio Publico do Estado de Santa Catarina
- **Oficio Circular no 14/2026/SED** -- Orientacoes para distribuicao de aulas (ano letivo 2027)

## Tecnologias

- HTML/CSS/JavaScript puro (sem frameworks ou dependencias externas)
- CSS e JS separados em arquivos externos para melhor organizacao e manutencao
- Google Apps Script (backend para recebimento dos dados)
- Google Sheets (armazenamento das solicitacoes)
