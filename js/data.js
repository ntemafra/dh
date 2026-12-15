// DADOS DAS VAGAS — adicione novas escolas aqui
// ============================================================
var ESCOLAS = [
  {
    nome: "EEB Alinor Vieira Corte",
    codigo: "40932",
    pesquisa: "40932-EEB ALINOR VIEIRA CORTE",
    municipio: "Mafra",
    vagas: [
      { cod: "144644", disciplina: "301-MAT-Matemática", aulas: 9, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - 4 AULAS VESPERTINO E 5 AULAS NOTURNO." },
      { cod: "144647", disciplina: "536-FIL-Filosofia", aulas: 3, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - 1 AULA MATUTINO E 2 AULAS VESPERTINO." },
      { cod: "144650", disciplina: "437-SOC-Sociologia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - 10 AULAS MATUTINO E 6 AULAS VESPERTINO." },
      { cod: "144659", disciplina: "302-GEO-Geografia", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - 6 AULAS NOTURNO." },
      { cod: "144669", disciplina: "513-QUI-Química", aulas: 32, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A READAPTAÇÃO ATÉ 04/04/2027 (16 AULAS MATUTINO, 14 AULAS VESPERTINO E 2 AULAS NOTURNO)" },
      { cod: "144674", disciplina: "513-QUI-Química", aulas: 2, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - 2 AULAS NOTURNO." },
      { cod: "144678", disciplina: "475-FIS-Física", aulas: 2, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - 2 AULAS NOTURNO." },
      { cod: "144682", disciplina: "612-CIE-Ciências", aulas: 15, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A LICENÇA ESPECIAL ATÉ 01/04/2027 (15 AULAS VESPERTINO)." },
      { cod: "144691", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 32, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A FUNÇÃO GRATIFICADA (16 AULAS MATUTINO E 16 AULAS VESPERTINO)." },
      { cod: "144693", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 5, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A FUNÇÃO GRATIFICADA - 3 AULAS MATUTINO E 2 AULAS VESPERTINO." },
      { cod: "144704", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 32, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A FUNÇÃO GRATIFICADA (15 AULAS MATUTINO, 10 AULAS VESPERTINO E 7 AULAS NOTURNO)." },
      { cod: "144709", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 8, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A FUNÇÃO GRATIFICADA (8 AULAS MATUTINO)" },
      { cod: "144711", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 8, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - 8 AULAS VESPERTINO." },
      { cod: "144722", disciplina: "307-EFI-Educação Física", aulas: 3, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA - VINCULADA A READAPTAÇÃO ATÉ 28/04/2027 (3 AULAS NOTURNO)." }
    ]
  },
  {
    nome: "EEB Amandus Bauer",
    codigo: "39969",
    pesquisa: "39969-EEB AMANDUS BAUER",
    municipio: "Mafra",
    vagas: [
      { cod: "144500", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 23, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA (319) LÍNGUA ESTRANGEIRA - INGLÊS. ( T otal 23 aulas:Matutino:11 Vespertino: 12)" },
      { cod: "144502", disciplina: "255-BIL-Biologia", aulas: 9, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA (255) BIOLOGIA.(T otal:9 aulas - Matutino)" },
      { cod: "144504", disciplina: "475-FIS-Física", aulas: 5, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA (475) FÍSICA.(T otal:6 aulas Matutino)" },
      { cod: "144506", disciplina: "513-QUI-Química", aulas: 5, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA (513) QUÍMICA.(T otal:6 aulas - Matutino)" },
      { cod: "144601", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 3, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA ESPANHOL(320) (T otal:3 aulas- Matutino)" },
      { cod: "144603", disciplina: "536-FIL-Filosofia", aulas: 5, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA FILOSOFIA (536).(T otal:5 aula- Matutino)." },
      { cod: "144605", disciplina: "437-SOC-Sociologia", aulas: 5, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA SOCIOLOGIA (437).(T otal:5 aulas-Matutino)" },
      { cod: "144607", disciplina: "628-ATE-Arte", aulas: 20, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA ARTES (628).(T otal:20 aulas - Matutino:5 Vespertino:15)." },
      { cod: "144609", disciplina: "611-ERE-Ensino Religioso", aulas: 9, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA ENSINO RELIGIOSO (611).(T otal: 9 aulas - Matutino:3 ,Vespertino:6)." },
      { cod: "144610", disciplina: "612-CIE-Ciências", aulas: 3, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB AMANDUS BAUER. AULAS NA DISCIPLINA CIÊNCIAS (612).(T otal:3 aulas - Vespertino)" }
    ]
  },
  {
    nome: "EEB Antônio Blaskowski",
    codigo: "39985",
    pesquisa: "39985-EEB ANTONIO BLASKOWSKI",
    municipio: "Mafra",
    vagas: [
      { cod: "144362", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 3, obs: "vaga alteração CH 2027 3 AULAS MATUTINO" },
      { cod: "144363", disciplina: "611-ERE-Ensino Religioso", aulas: 9, obs: "vaga para alteração 2027. 3 AULAS MATUTINO E 6 VESPERTINO" },
      { cod: "144364", disciplina: "437-SOC-Sociologia", aulas: 5, obs: "vaga alteração CH 2027. 5 AULAS MATUTINO" },
      { cod: "144365", disciplina: "475-FIS-Física", aulas: 6, obs: "vaga alteração CH 2027. 6 AULAS MATUTINO" },
      { cod: "144366", disciplina: "513-QUI-Química", aulas: 6, obs: "vaga alteração CH 2027. 6 AULAS MATUTINO" },
      { cod: "144367", disciplina: "536-FIL-Filosofia", aulas: 5, obs: "vaga alteração CH 2027. 5 AULAS MATUTINO" },
      { cod: "144368", disciplina: "5520-DMB-Pedagogia", aulas: 20, obs: "vaga alteração CH 2027. 16 AULAS VESPERTINO" }
    ]
  },
  {
    nome: "EEB Barão de Antonina",
    codigo: "39454",
    pesquisa: "39454-EEB BARAO DE ANTONINA",
    municipio: "Mafra",
    vagas: [
      { cod: "144723", disciplina: "628-ATE-Arte", aulas: 13, obs: "Aulas para 2027 alteração e CNA" },
      { cod: "144724", disciplina: "513-QUI-Química", aulas: 17, obs: "Aula para alteração 2027 e CNA" }
    ]
  },
  {
    nome: "CEDUP Licurgo Aleixo Nora",
    codigo: "138738",
    pesquisa: "138738-CEDUP PROFESSOR LYCURGO ALEIXO NORA",
    municipio: "Mafra",
    vagas: [
      { cod: "144476", disciplina: "628-ATE-Arte", aulas: 7, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144478", disciplina: "255-BIL-Biologia", aulas: 6, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144479", disciplina: "307-EFI-Educação Física", aulas: 8, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144481", disciplina: "536-FIL-Filosofia", aulas: 8, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144483", disciplina: "475-FIS-Física", aulas: 12, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144485", disciplina: "302-GEO-Geografia", aulas: 12, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144489", disciplina: "304-HIS-História", aulas: 11, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144493", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 18, obs: "As aulas são destinadas às turmas do Ensino Médio Integrado à Educação Profissional, nos cursos técnicos de Agronegócio, Administração e Informática. Ressaltamos que a matriz curricular contempla aulas de Inglês T écnico, sendo necessário que o profissional possua bom domínio da língua inglesa a fim de atender adequadamente às necessidades pedagógicas dos cursos; principalmente do T écnico em Informática. Aulas no período matutino." },
      { cod: "144503", disciplina: "255-BIL-Biologia", aulas: 6, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144505", disciplina: "301-MAT-Matemática", aulas: 17, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144507", disciplina: "513-QUI-Química", aulas: 13, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144508", disciplina: "437-SOC-Sociologia", aulas: 14, obs: "As aulas são das turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Há aulas de Sociologia do Trabalho. Aulas no período matutino." },
      { cod: "144548", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144549", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 3, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144550", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144551", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 3, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144552", disciplina: "147-DIR-Direito", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144553", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144554", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144556", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 5, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144557", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144558", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144559", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144560", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144562", disciplina: "147-DIR-Direito", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144563", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 3, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144565", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144566", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144567", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144568", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 3, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144569", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144570", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 3, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144571", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144572", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144573", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144574", disciplina: "4554-IEC-Informação e Comunicação A", aulas: 2, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144613", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 6, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." },
      { cod: "144615", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 8, obs: "As aulas são nas turmas do Ensino Médio Integrado à Educação Profissional, nos cursos T écnicos de: Agronegócio; Administração; e Informática. Aulas no período matutino." }
    ]
  },
  {
    nome: "CEJA de Mafra",
    codigo: "701521",
    pesquisa: "701521-CEJA DE MAFRA",
    municipio: "Mafra",
    vagas: [
      { cod: "144725", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA SEGUNDA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144727", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA TERÇA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144729", disciplina: "4057-CNT-Ciências da Natureza e suas Tecnologias", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUARTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144730", disciplina: "2854-F54-Ciências Humanas", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUINTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144731", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUINTA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144734", disciplina: "4057-CNT-Ciências da Natureza e suas Tecnologias", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA TERÇA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144735", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUARTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144740", disciplina: "5915-QP-Qualificação Profissional", aulas: 12, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 10 AULAS NA SEGUNDA E QUINTA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MÉDIO)." },
      { cod: "144748", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA SEGUNDA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144749", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA TERÇA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144750", disciplina: "2854-F54-Ciências Humanas", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUARTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144752", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUINTA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144755", disciplina: "2907-G07-Nivelamento do EJA", aulas: 16, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 10 AULAS SEGUNDA E TERÇA. PLANEJAMENTO 5 AULAS NA QUINTA-FEIRA E 01 AULA NA SEXTA- FEIRA." },
      { cod: "144757", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA SEGUNDA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144758", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA TERÇA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144759", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUINTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144761", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA SEGUNDA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144762", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUINTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144766", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA SEDE DO CEJA - 05 AULAS NA QUARTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144770", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE ITAIOPOLIS - 05 AULAS NA SEGUNDA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144771", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA UD DE ITAIOPOLIS - 05 AULAS NA QUARTA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144772", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE ITAIOPOLIS - 05 AULAS NA QUINTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144773", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE ITAIOPOLIS - 05 AULAS NA SEGUNDA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144774", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE ITAIOPOLIS - 05 AULAS NA TERÇA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144775", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA UD DE ITAIOPOLIS - 05 AULAS NA QUINTA-FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144781", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE PAPANDUVA - 05 AULAS NA SEGUNDA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144785", disciplina: "2854-F54-Ciências Humanas", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE PAPANDUVA - 05 AULAS NA TERÇA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144787", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE PAPANDUVA - 05 AULAS NA QUINTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144788", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE PAPANDUVA - 05 AULAS NA SEGUNDA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144790", disciplina: "301-MAT-Matemática", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE PAPANDUVA - 05 AULAS NA TERÇA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144795", disciplina: "2854-F54-Ciências Humanas", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD DE PAPANDUVA - 05 AULAS NA QUARTA-FEIRA / 01 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144797", disciplina: "41-LGG-Linguagens", aulas: 14, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 10 AULAS NA SEGUNDA E QUARTA- FEIRA / 04 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144800", disciplina: "255-BIL-Biologia", aulas: 12, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 10 AULAS NA TERÇA E QUINTA- FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144802", disciplina: "41-LGG-Linguagens", aulas: 14, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 10 AULAS NA TERÇA E QUARTA- FEIRA / 04 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144805", disciplina: "255-BIL-Biologia", aulas: 12, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 10 AULAS NA SEGUNDA E QUINTA- FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO FUNDAMENTAL)." },
      { cod: "144807", disciplina: "4057-CNT-Ciências da Natureza e suas Tecnologias", aulas: 6, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 5 AULAS NA QUINTA- FEIRA / 01 AULA DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MEDIO)." },
      { cod: "144810", disciplina: "41-LGG-Linguagens", aulas: 14, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 10 AULAS NA SEGUNDA E TERÇA- FEIRA / 04 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MEDIO)." },
      { cod: "144812", disciplina: "41-LGG-Linguagens", aulas: 7, obs: "CRE MAFRA - ATUAR NA UD PRESÍDIO REGIONAL - 05 AULAS NA QUARTA- FEIRA / 02 AULAS DE PLANEJAMENTO NA SEXTA-FEIRA ( ENSINO MEDIO)." }
    ]
  },
  {
    nome: "EEF Cristo Rei",
    codigo: "39179",
    pesquisa: "39179-EEF CRISTO REI",
    municipio: "Mafra",
    vagas: [
      { cod: "144329", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 16, obs: "CRE MAFRA - MAFRA - 16 AULAS EXCEDENTES, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144378", disciplina: "301-MAT-Matemática", aulas: 16, obs: "CRE MAFRA - MAFRA - MATEMÁTICA, 16 AULAS EXCEDENTES, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144382", disciplina: "304-HIS-História", aulas: 3, obs: "CRE MAFRA - MAFRA - HISTÓRIA, 3 AULAS EXCEDENTES, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144383", disciplina: "304-HIS-História", aulas: 9, obs: "CRE MAFRA - MAFRA - HISTÓRIA 9 AULAS VINCULADAS (READAPTAÇÃO) ATÉ 05/08/2027, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144384", disciplina: "302-GEO-Geografia", aulas: 12, obs: "CRE MAFRA - MAFRA - GEOGRAFIA 12 AULAS EXCEDENTES, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144385", disciplina: "307-EFI-Educação Física", aulas: 24, obs: "CRE MAFRA - MAFRA - EDUCAÇÃO FÍSICA 24 AULAS VINCULADAS (READAPTAÇÃO), PERÍODO MATUTINO E VESPERTINO - EEF CRISTO REI" },
      { cod: "144387", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 16, obs: "CRE MAFRA - MAFRA - LINGUA ESTRANGEIRA - INGLÊS, 16 AULAS EXCEDENTES, PERÍODO MATUTINO E VESPERTINO - EEF CRISTO REI" },
      { cod: "144388", disciplina: "611-ERE-Ensino Religioso", aulas: 8, obs: "CRE MAFRA - MAFRA - ENSINO RELIGIOSO, 08 AULAS EXCEDENTES, PERÍODO MATUTINO E VESPERTINO - EEF CRISTO REI" },
      { cod: "144390", disciplina: "255-BIL-Biologia", aulas: 12, obs: "CRE MAFRA - MAFRA - CIENCIAS, 12 AULAS EXCEDENTES, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144392", disciplina: "628-ATE-Arte", aulas: 20, obs: "CRE MAFRA - MAFRA - ARTE, 20 AULAS EXCEDENTES, PERÍODO MATUTINO E VESPERTINO - EEF CRISTO REI" },
      { cod: "144956", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MAFRA - SÉRIES INICIAIS, 16 AULAS EXCEDENTES, PERÍODO MATUTINO - EEF CRISTO REI" },
      { cod: "144957", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MAFRA - SÉRIES INICIAIS, 16 AULAS EXCEDENTES, PERÍODO VESPERTINO - EEF CRISTO REI" }
    ]
  },
  {
    nome: "EEB Dr. Francisco Izabel",
    codigo: "39462",
    pesquisa: "39462-EEB DR FRANCISCO IZABEL",
    municipio: "Mafra",
    vagas: [
      { cod: "144380", disciplina: "612-CIE-Ciências", aulas: 12, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- CIÊNCIAS 6 aulas matutino/6 aulas vespertino." },
      { cod: "144381", disciplina: "255-BIL-Biologia", aulas: 9, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- BIOLOGIA 9 aulas matutino" },
      { cod: "144386", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 3, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- ESPANHOL 3 aulas matutino." },
      { cod: "144389", disciplina: "475-FIS-Física", aulas: 6, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- FÍSICA 6 aulas matutino." },
      { cod: "144391", disciplina: "513-QUI-Química", aulas: 6, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- QUÍMICA 6 aulas matutino." },
      { cod: "144393", disciplina: "536-FIL-Filosofia", aulas: 5, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- FILOSOFIA 5 aulas matutino." },
      { cod: "144394", disciplina: "301-MAT-Matemática", aulas: 12, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- MATEMÁTICA 4 aulas matutino/8 aulas vespertino." },
      { cod: "144397", disciplina: "304-HIS-História", aulas: 18, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- HISTÓRIA 10 aulas matutino excedentes. 2 aulas matutino vinculadas/ 6 aulas vespertino vinculadas Licença Prêmio até 12/02/2027- Simoneli Sauer CPF 023.281.999-84." },
      { cod: "144405", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 8, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- INGLÊS 2 aulas matutino vinculadas Direção/6 aulas vespertino excedente ." },
      { cod: "144409", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 14, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL, LPL 14 aulas Ensino Médio, aulas vinculadas a Função Gratificada (diretor), matutino." },
      { cod: "144414", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 16, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL 16 aulas LP , Ensino Fundamental, aulas vinculadas a Função Gratificada (diretor), 8 matutino e 8 vespertino." },
      { cod: "144419", disciplina: "628-ATE-Arte", aulas: 29, obs: "CRE MAFRA- EEB DR FRANCISCO IZABEL- ARTE- 16 aulas matutino/ 13 vespertino (9 aulas EF iniciais matutino/9 aulas EF iniciais vespertino- 4 aulas EF finais matutino/4 aulas EF finais vespertino - 3 aulas EM matutino) Vinculadas a Função Gratificada (diretor)" }
    ]
  },
  {
    nome: "EEB Francisco Nicolau Fuck",
    codigo: "41084",
    pesquisa: "41084-EEB FRANCISCO NICOLAU FUCK",
    municipio: "Mafra",
    vagas: [
      { cod: "144967", disciplina: "5520-DMB-Pedagogia", aulas: 20, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 20 AULAS NA DISCIPLINA (5520) PEDAGOGIA. SENDO NO PERÍODO VESPERTINO." },
      { cod: "144969", disciplina: "5520-DMB-Pedagogia", aulas: 40, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 40 AULAS NA DISCIPLINA (5520) PEDAGOGIA. SENDO NO PERÍODO MATUTINO E VESPERTINO." },
      { cod: "144971", disciplina: "536-FIL-Filosofia", aulas: 5, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 05 AULAS NA DISCIPLINA (536) FILOSOFIA. SENDO NO PERÍODO MATUTINO." },
      { cod: "144972", disciplina: "513-QUI-Química", aulas: 6, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 06 AULAS NA DISCIPLINA (513) QUÍMICA. SENDO NO PERÍODO MATUTINO." },
      { cod: "144973", disciplina: "475-FIS-Física", aulas: 6, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 06 AULAS NA DISCIPLINA (475) FÍSICA. SENDO NO PERÍODO MATUTINO." },
      { cod: "144974", disciplina: "437-SOC-Sociologia", aulas: 5, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 05 AULAS NA DISCIPLINA (437) SOCIOLOGIA. SENDO NO PERÍODO MATUTINO." },
      { cod: "144975", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 3, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 03 AULAS NA DISCIPLINA (320) ESPANHOL. SENDO NO PERÍODO MATUTINO." },
      { cod: "144976", disciplina: "307-EFI-Educação Física", aulas: 23, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 23 AULAS NA DISCIPLINA (307) EDUC. FÍSICA. SENDO NO PERÍODO MATUTINO E VESPERTINO." },
      { cod: "144977", disciplina: "611-ERE-Ensino Religioso", aulas: 9, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 09 AULAS NA DISCIPLINA (611) ENSINO RELIGIOSO. SENDO NO PERÍODO MATUTINO E VESPERTINO." },
      { cod: "144978", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 7, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 07 AULAS NA DISCIPLINA (319) INGLÊS. SENDO NO PERÍODO MATUTINO E VESPERTINO." },
      { cod: "144979", disciplina: "612-CIE-Ciências", aulas: 12, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 12 AULAS NA DISCIPLINA (612) CIÊNCIAS. SENDO NO PERÍODO MATUTINO E VESPERTINO." },
      { cod: "144980", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 10, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO / RESIDÊNCIA FUCK - EEB FRANCISCO NICOLAU FUCK. 10 AULAS NA DISCIPLINA (401) LINGUA PORTUGUESA. SENDO NO PERÍODO MATUTINO E VESPERTINO." }
    ]
  },
  {
    nome: "EEB Prof. Gustavo Friedrich",
    codigo: "38920",
    pesquisa: "38920-EEB PROF GUSTAVO FRIEDRICH",
    municipio: "Mafra",
    vagas: [
      { cod: "144475", disciplina: "5520-DMB-Pedagogia", aulas: 20, obs: "MUNICIPIO DE MAFRA - EEB PROF . GUSTAVO FRIEDRICH 20HORAS ANOS INICIAIS PERÍODO VESPERTINO." },
      { cod: "144482", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 8, obs: "MUNICIPIO DE MAFRA - EEB PROF . GUSTAVO FRIEDRICH 8 AULAS VESPERTINO, LINGUA PORTUGUESA ANOS FINAIS." }
    ]
  },
  {
    nome: "EEB Hercílio Buch",
    codigo: "38571",
    pesquisa: "38571-EEB HERCILIO BUCH",
    municipio: "Mafra",
    vagas: [
      { cod: "144342", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 17, obs: "CRE MAFRA - MUNICÍPIO DE MAFRA – EEB HERCÍLIO BUCH. 17 AULAS DE INGLÊS (ENSINO FUNDAMENTAL E MÉDIO)." },
      { cod: "144343", disciplina: "611-ERE-Ensino Religioso", aulas: 5, obs: "CRE MAFRA - MUNICÍPIO DE MAFRA – EEB HERCÍLIO BUCH. 5 AULAS DE ENSINO RELIGIOSO, FUNDAMENTAL - ANOS FINAIS." },
      { cod: "144344", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 4, obs: "CRE MAFRA - MUNICÍPIO DE MAFRA – EEB HERCÍLIO BUCH. 4 AULAS DE ESPANHOL." },
      { cod: "144345", disciplina: "437-SOC-Sociologia", aulas: 7, obs: "CRE MAFRA - MUNICÍPIO DE MAFRA – EEB HERCÍLIO BUCH. 7 AULAS DE SOCIOLOGIA." },
      { cod: "144346", disciplina: "536-FIL-Filosofia", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO DE MAFRA – EEB HERCÍLIO BUCH. 6 AULAS DE FILOSOFIA." }
    ]
  },
  {
    nome: "EEB Irene Reva Zadorosny",
    codigo: "40592",
    pesquisa: "40592-EEB IRENE REVA ZADOROSNY",
    municipio: "Mafra",
    vagas: [
      { cod: "144454", disciplina: "611-ERE-Ensino Religioso", aulas: 4, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - ZONA RURAL 4 AULAS DE ENSINO RELIGIOSO 1 AULA MATUTINO 3 AULAS VESPERTINO" },
      { cod: "144456", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 3, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA ZONA RURAL 3 AULAS DE ESPANHOL 3 AULAS MATUTINO" },
      { cod: "144459", disciplina: "437-SOC-Sociologia", aulas: 5, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - ZONA RURAL 5 AULAS MATUTINO" },
      { cod: "144460", disciplina: "475-FIS-Física", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - ZONA RURAL 6 AULAS MATUTINO" },
      { cod: "144462", disciplina: "513-QUI-Química", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - ZONA RURAL 6 AULAS MATUTINO" },
      { cod: "144465", disciplina: "536-FIL-Filosofia", aulas: 5, obs: "CRE MAFRA - MUNICÍPIO DE PAPANDUVA - ZONA RURAL 05 AULAS MATUTINO" }
    ]
  },
  {
    nome: "EEB Jovino Lima",
    codigo: "39470",
    pesquisa: "39470-EEB JOVINO LIMA",
    municipio: "Mafra",
    vagas: [
      { cod: "144577", disciplina: "255-BIL-Biologia", aulas: 15, obs: "CIÊNCIAS: 09 aulas matutino Ensino Fundamental e 06 aulas vespertino Ensino Fundamental" },
      { cod: "144581", disciplina: "536-FIL-Filosofia", aulas: 9, obs: "FILOSOFIA: 9 aulas matutino. (Ensino Médio T écnico e Regular)." },
      { cod: "144584", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 2, obs: "ESPANHOL: 02 aulas matutino, Ensino Médio Regular." },
      { cod: "144586", disciplina: "513-QUI-Química", aulas: 8, obs: "QUÍMICA: 08 aulas Matutino, Ensino Médio T écnico e Regular." },
      { cod: "144627", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 1º02 turno Matutino; 02 aulas LOGÍSTICA." },
      { cod: "144630", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 1º02 turno Matutino; 02 aulas ADMINISTRAÇÃO." },
      { cod: "144632", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 1º02 turno Matutino; 02 aulas GESTÃO DE ESTOQUES, ARMAZENAMENTO E MOVIMENTAÇÃO." },
      { cod: "144635", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 1º02 turno Matutino; 02 aulas SEGURANÇA E HIGIENE DO TRABALHO." },
      { cod: "144636", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 2º02 turno Matutino; 02 aulas DIREITO E LEGISLAÇÃO." },
      { cod: "144638", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 3, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 2º02 turno Matutino; 03 aulas SISTEMAS DE INFORMAÇÃO." },
      { cod: "144640", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 2º02 turno Matutino; 02 aulas GESTÃO DE CUSTOS LOGÍSTICOS." },
      { cod: "144642", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Logística Ens. Médio Profissionalizante, Turma 2º02 turno Matutino; 02 aulas GESTÃO DE TRANSPORTES E INFRAESTRUTURA." },
      { cod: "144645", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 3, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 2º01 turno Matutino; 03 aulas ADMINISTRAÇÃO DA PRODUÇÃO." },
      { cod: "144648", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 2º01 turno Matutino; 02 aulas METROLOGIA." },
      { cod: "144649", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 2º01 turno Matutino; 02 aulas NORMATIZAÇÃO E LEGISLAÇÃO DA QUALIDADE." },
      { cod: "144651", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 2º01 turno Matutino; 02 aulas PROCESSOS DE FABRICAÇÃO." },
      { cod: "144653", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 3º 01 turno Matutino; 02 aulas METODOLOGIA CIENTÍFICA." },
      { cod: "144656", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 3º 01 turno Matutino; 02 aulas CUSTOS DA QUALIDADE." },
      { cod: "144658", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 3º 01 turno Matutino; 02 aulas AUDITORIA DA QUALIDADE." },
      { cod: "144661", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "T écnico em Qualidade Ens. Médio Profissionalizante, Turma 3º 01 turno Matutino; 02 aulas CONTROLE ESTATÍSTICO DE PROCESSOS." }
    ]
  },
  {
    nome: "EEB Manoel Estevão Furtado",
    codigo: "40940",
    pesquisa: "40940-EEB MANOEL ESTEVAO FURTADO",
    municipio: "Mafra",
    vagas: [
      { cod: "144283", disciplina: "301-MAT-Matemática", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 04 aulas- matutino" },
      { cod: "144284", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 06 aulas- 03 aulas matutino e 03 aulas vespertino" },
      { cod: "144285", disciplina: "628-ATE-Arte", aulas: 2, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 02 aulas vespertino" },
      { cod: "144286", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 6, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA- 06 aulas matutino" },
      { cod: "144287", disciplina: "475-FIS-Física", aulas: 10, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA- 06 aulas matutino e 04 aulas vespertino" },
      { cod: "144289", disciplina: "437-SOC-Sociologia", aulas: 7, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA- 05 aulas matutino e 03 aulas vespertino" },
      { cod: "144290", disciplina: "536-FIL-Filosofia", aulas: 8, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA- 05 aulas matutino e 03 vespertino" },
      { cod: "144292", disciplina: "475-FIS-Física", aulas: 14, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 08 aulas matutino e 06 aulas vespertino- aulas vinculadas" },
      { cod: "144293", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 02 aulas matutino e 02 aulas vespertino" },
      { cod: "144294", disciplina: "147-DIR-Direito", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 02 aulas matutino e 02 aulas vespertino" },
      { cod: "144295", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 02 aulas matutino e 02 aulas vespertino" },
      { cod: "144296", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 02 aulas matutino e 02 aulas vespertino" },
      { cod: "144297", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 6, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 03 aulas matutino e 03 aulas vespertino" },
      { cod: "144299", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA- 02 aulas matutino e 02 aulas vespertino" },
      { cod: "144300", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 4, obs: "CRE MAFRA -MUNICÍPIO DE PAPANDUVA 02 aulas matutino e 02 aulas vespertino" }
    ]
  },
  {
    nome: "EEB Manoel Ribeiro",
    codigo: "103144",
    pesquisa: "103144-EEB MANOEL RIBEIRO",
    municipio: "Mafra",
    vagas: [
      { cod: "144697", disciplina: "304-HIS-História", aulas: 21, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 12 AULAS MATUTINO / 9 AULAS VESPERTINO." },
      { cod: "144698", disciplina: "301-MAT-Matemática", aulas: 28, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 16 AULAS MATUTINO E 12 AULAS VESPERTINO." },
      { cod: "144701", disciplina: "302-GEO-Geografia", aulas: 21, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 12 AULAS MATUTINO / 9 AULAS VESPERTINO." },
      { cod: "144703", disciplina: "307-EFI-Educação Física", aulas: 21, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 12 AULAS MATUTINO (3 VINCULADA) E 9 AULAS VESPERTINO - AULAS EXCEDENTES." },
      { cod: "144705", disciplina: "628-ATE-Arte", aulas: 4, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 4 AULAS VESPERTINO." },
      { cod: "144706", disciplina: "307-EFI-Educação Física", aulas: 30, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 15 AULAS MATUTINO E 15 AULAS VESPERTINO - AULAS VINCULADAS FUNÇÃO GRATIFICADA." },
      { cod: "144707", disciplina: "611-ERE-Ensino Religioso", aulas: 17, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 9 AULAS MATUTINO - 8 AULAS VESPERTINO." },
      { cod: "144760", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 22, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - 12 AULAS MATUTINO E 10 AULAS VESPERTINO - SÉRIES INICIAIS 1º AO 5º ANO E 8ª ANO." },
      { cod: "144780", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - TURMA 4º ANO VESPERTINO - PROFESSOR REGENTE DE TURMA - VAGA VINCULADA FUNÇÃO GRATIFICADA." },
      { cod: "144784", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB MANOEL RIBEIRO - TURMA 4º ANO MATUTINO - PROFESSOR REGENTE DE TURMA - VAGA VINCULADA FUNÇÃO GRATIFICADA." }
    ]
  },
  {
    nome: "EEB Monteiro Lobato",
    codigo: "38911",
    pesquisa: "38911-EEB MONTEIRO LOBATO",
    municipio: "Mafra",
    vagas: [
      { cod: "144547", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNIC. DE MAFRA - EEB MONTEIRO LOBATO 16 AULAS MATUTINO. VAGA VINCULADA READAPTAÇÃO ATÉ 21/05/27 COM POSSIBILIDADE DE RENOVAÇÃO DA READAPTAÇÃO. TURMA 2º ANO." },
      { cod: "144555", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNIC.DE MAFRA - EEB MONTEIRO LOBATO 16 AULAS VESPERTINO. VAGA VINCULADA READAPTAÇÃO ATÉ 21/05/27 COM POSSIBILIDADE DE RENOVAÇÃO DA READAPTAÇÃO. TURMA 2º ANO" },
      { cod: "144561", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNIC.DE MAFRA - EEB MONTEIRO LOBATO 16 AULAS MATUTINO. VAGA VINCULADA READAPTAÇÃO ATÉ 13/08/27 COM POSSIBILIDADE DE RENOVAÇÃO DA READAPTAÇÃO. TURMA 4º ANO" },
      { cod: "144564", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNC. DE MAFRA - EEB MONTEIRO LOBATO 16 AULAS VESPERTINO. VAGA VINCULADA READAPTAÇÃO ATÉ 13/08/27 COM POSSIBILIDADE DE RENOVAÇÃO DA READAPTAÇÃO. TURMA 4º ANO" },
      { cod: "144580", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 8, obs: "CRE MAFRA - MUN. DE MAFRA - EEB MONTEIRO LOBATO 8 AULAS- 4 matutino e 4 vespertino turmas anos iniciais. VAGA excedente." },
      { cod: "144594", disciplina: "628-ATE-Arte", aulas: 14, obs: "CRE MAFRA - MUN. DE MAFRA - EEB MONTEIRO LOBATO 14 AULAS - 06 matutino e 08 vespertino - excedentes" },
      { cod: "144617", disciplina: "611-ERE-Ensino Religioso", aulas: 18, obs: "CRE MAFRA - MUN. DE MAFRA - EEB MONTEIRO LOBATO 18 AULAS - 09 matutino e 09 vespertino - excedentes" }
    ]
  },
  {
    nome: "EEB Odir Zanelatto",
    codigo: "40487",
    pesquisa: "40487-EEB ODIR ZANELATTO",
    municipio: "Mafra",
    vagas: [
      { cod: "145040", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE DE MAFRA - Município de Itaiópolis/SC EEB ODIR ZANELATTO - (16 h/a Matutino) 3º ANO I - Anos Iniciais. Aulas de segunda a sexta-feira." },
      { cod: "145043", disciplina: "628-ATE-Arte", aulas: 6, obs: "CRE DE MAFRA - Município de Itaiópolis/SC EEB ODIR ZANELATTO Aulas excedentes Matutino: 04 h/a Vespertino: 02 h/a." },
      { cod: "145044", disciplina: "301-MAT-Matemática", aulas: 12, obs: "CRE DE MAFRA - Município de Itaiópolis/SC EEB ODIR ZANELATTO Aulas vinculadas - Até 23/04/2027 - Possível prorrogação. Vespertino: 12 h/a." },
      { cod: "145051", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE DE MAFRA - Município de Itaiópolis/SC EEB ODIR ZANELATTO Aulas vinculadas - Até 03/04/2027 - Possível prorrogação. Anos Iniciais Matutino: 16 h/a." },
      { cod: "145055", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE DE MAFRA - Município de Itaiópolis/SC EEB ODIR ZANELATTO Aulas vinculadas - Até 03/04/2027 - Possível prorrogação. Anos Iniciais Vespertino: 16 h/a." }
    ]
  },
  {
    nome: "EEB Prof. Maria Paula Feres",
    codigo: "38890",
    pesquisa: "38890-EEB PROF MARIA PAULA FERES",
    municipio: "Mafra",
    vagas: [
      { cod: "144591", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - FUNÇÃO GRATIFICADA - 5º ANO MATUTINO." },
      { cod: "144592", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - FUNÇÃO GRATIFICADA - 5º ANO VESPERTINO" },
      { cod: "144595", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - READAPTAÇÃO - ATÉ 04/03/2027 - 2º ANO MATUTINO." },
      { cod: "144596", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - READAPTAÇÃO - ATÉ 04/03/2027 - 2º ANO VESPERTINO." },
      { cod: "144597", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 18, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - READAPTAÇÃO ATÉ 11/06/2027." },
      { cod: "144598", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 11, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144600", disciplina: "301-MAT-Matemática", aulas: 20, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - READAPTAÇÃO ATÉ 22/11/2027." },
      { cod: "144602", disciplina: "301-MAT-Matemática", aulas: 4, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - AFASTAMENTO PARA CRE." },
      { cod: "144604", disciplina: "301-MAT-Matemática", aulas: 10, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144612", disciplina: "255-BIL-Biologia", aulas: 27, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - FUNÇÃO GRATIFICADA - ATÉ 31/12/2027." },
      { cod: "144616", disciplina: "304-HIS-História", aulas: 3, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - FUNÇÃO GRATIFICADA - ATÉ 31/12/2027." },
      { cod: "144618", disciplina: "513-QUI-Química", aulas: 12, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144621", disciplina: "513-QUI-Química", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - AFASTAMENTO CRE." },
      { cod: "144624", disciplina: "475-FIS-Física", aulas: 18, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - AFASTAMENTO PARA CRE." },
      { cod: "144625", disciplina: "255-BIL-Biologia", aulas: 12, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - READAPTAÇÃO ATÉ 22/11/2027." },
      { cod: "144629", disciplina: "255-BIL-Biologia", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA VINCULADA - FUNÇÃO GRATIFICADA - ATÉ 31/12/2027." },
      { cod: "144631", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 7, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144684", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144686", disciplina: "147-DIR-Direito", aulas: 2, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144687", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144688", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144689", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 3, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144690", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE." },
      { cod: "144702", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB PROFª MARIA PAULA FERES. VAGA EXCEDENTE. 4º ANO VESPERTINO." }
    ]
  },
  {
    nome: "EEB Paulo Cristiano Heyse",
    codigo: "39977",
    pesquisa: "39977-EEB PAULO CRISTIANO HEYSE",
    municipio: "Mafra",
    vagas: [
      { cod: "144334", disciplina: "255-BIL-Biologia", aulas: 9, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (612) CIÊNCIAS. TOTALIZANDO: 09 AULAS, NO PERÍODO VESPERTINO." },
      { cod: "144335", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 10, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (319) LÍNGUA ESTRANGEIRA - INGLÊS. TOTALIZANDO: 10 AULAS, SENDO: 02 AULAS NO MATUTINO E 08 AULAS NO VESPERTINO." },
      { cod: "144336", disciplina: "255-BIL-Biologia", aulas: 9, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (255) BIOLOGIA. TOTALIZANDO: 09 AULAS, NO PERÍODO MATUTINO." },
      { cod: "144337", disciplina: "437-SOC-Sociologia", aulas: 5, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (437) SOCIOLOGIA. TOTALIZANDO: 05 AULAS, NO PERÍODO MATUTINO." },
      { cod: "144338", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 3, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (320) LÍNGUA ESTRANGEIRA - ESPANHOL. TOTALIZANDO: 03 AULAS, NO PERÍODO MATUTINO." },
      { cod: "144339", disciplina: "475-FIS-Física", aulas: 6, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (475) FÍSICA. TOTALIZANDO: 06 AULAS, NO PERÍODO MATUTINO." },
      { cod: "144340", disciplina: "513-QUI-Química", aulas: 6, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (513) QUÍMICA. TOTALIZANDO: 06 AULAS, NO PERÍODO MATUTINO." },
      { cod: "144341", disciplina: "536-FIL-Filosofia", aulas: 5, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB PAULO CRISTIANO HEYSE. AULAS NA DISCIPLINA (536) FILOSOFIA. TOTALIZANDO: 05 AULAS, NO PERÍODO MATUTINO." }
    ]
  },
  {
    nome: "EEB Pedro Gonçalves Ribeiro",
    codigo: "41092",
    pesquisa: "41092-EEB PEDRO GONCALVES RIBEIRO",
    municipio: "Mafra",
    vagas: [
      { cod: "144488", disciplina: "304-HIS-História", aulas: 12, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB PEDRO GONÇALVES RIBEIRO. 12 AULAS NA DISCIPLINA (304) HISTÓRIA. SENDO 06 AULAS NO PERÍODO MATUTINO E 06 AULAS NO PERÍODO VESPERTINO." },
      { cod: "144491", disciplina: "302-GEO-Geografia", aulas: 12, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB PEDRO GONÇALVES RIBEIRO. 12 AULAS NA DISCIPLINA (302) GEOGRAFIA. SENDO 06 AULAS NO PERÍODO MATUTINO E 06 AULAS NO PERÍODO VESPERTINO." },
      { cod: "144494", disciplina: "612-CIE-Ciências", aulas: 12, obs: "CRE/MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB PEDRO GONÇALVES RIBEIRO. 12 AULAS NA DISCIPLINA (612) CIÊNCIAS. SENDO 06 AULAS NO PERÍODO MATUTINO E 06 AULAS NO PERÍODO VESPERTINO." },
      { cod: "144496", disciplina: "611-ERE-Ensino Religioso", aulas: 9, obs: "CRE MAFRA - MUNICÍPIO DE MONTE CASTELO - EEB PEDRO GONÇALVES RIBEIRO. 09 AULAS ENSINO RELIGIOSO (ANOS INICIAIS E ANOS FINAIS)- 04 AULAS MATUTINO - 05 AULAS VESPERTINO." },
      { cod: "144499", disciplina: "5520-DMB-Pedagogia", aulas: 32, obs: "CRE MAFRA- MUNICÍPIO DE MONTE CASTELO- EEB PEDRO GONCALVES RIBEIRO - Turma: 4º ano matutino e 5º ano vespertino do Ensino Fundamental Anos Iniciais." },
      { cod: "144501", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA- MUNICÍPIO DE MONTE CASTELO- EEB PEDRO GONCALVES RIBEIRO - Turma: 1º ano do Ensino Fundamental Anos Iniciais - vespertino." }
    ]
  },
  {
    nome: "EEB Santo Antônio",
    codigo: "38938",
    pesquisa: "38938-EEB SANTO ANTONIO",
    municipio: "Mafra",
    vagas: [
      { cod: "144696", disciplina: "611-ERE-Ensino Religioso", aulas: 23, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 23 Aulas - 12 matutino e 11 vespertino Aulas Excedentes" },
      { cod: "144728", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 14, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 14 Aulas - 14 matutino Aulas Vinculadas - Readaptação" },
      { cod: "144732", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 19, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 19 Aulas - 19 vespertino Aulas Vinculadas - Readaptação" },
      { cod: "144742", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 16 Aulas - 16 h/a vespertino Aulas Excedentes" },
      { cod: "144745", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 16 Aulas - 16 h/a vespertino Aulas Excedentes" },
      { cod: "144799", disciplina: "628-ATE-Arte", aulas: 25, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 25 Aulas - 12 aulas matutino 13 aulas vespertino Aulas Excedentes" },
      { cod: "144825", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 32, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 32 Aulas - 16 aulas matutino 16 aulas vespertino Aulas vinculadas (Assessoria de Direção)" },
      { cod: "144833", disciplina: "437-SOC-Sociologia", aulas: 22, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 22 Aulas - 12 aulas matutino 10 aulas vespertino Aulas Vinculadas (Gestor Escolar)" },
      { cod: "144841", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 5, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 5 Aulas - 02 aulas matutino 03 aulas vespertino Aulas Excedentes" },
      { cod: "144843", disciplina: "513-QUI-Química", aulas: 6, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 06 Aulas - 04 aulas matutino 02 aulas vespertino Aulas Excedentes" },
      { cod: "144848", disciplina: "475-FIS-Física", aulas: 2, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 02 Aulas - 02 aulas matutino Aulas Excedentes" },
      { cod: "144853", disciplina: "255-BIL-Biologia", aulas: 9, obs: "CRE Mafra - Município de Mafra - EEB Santo Antônio 09 Aulas - 03 aulas matutino 06 aulas vespertino Aulas Excedentes" }
    ]
  },
  {
    nome: "EEB São João Batista",
    codigo: "40495",
    pesquisa: "40495-EEB SAO JOAO BATISTA",
    municipio: "Mafra",
    vagas: [
      { cod: "144692", disciplina: "612-CIE-Ciências", aulas: 12, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEBSÃO JOÃO BATISTA. AULAS NA DISCIPLINA (612) CIÊNCIAS." },
      { cod: "144694", disciplina: "304-HIS-História", aulas: 12, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEBSÃO JOÃO BATISTA. AULAS NA DISCIPLINA (304) HISTÓRIA." },
      { cod: "144695", disciplina: "611-ERE-Ensino Religioso", aulas: 9, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB SÃO JOÃO BATISTA. AULAS NA DISCIPLINA (611) ENSINO RELIGIOSO." },
      { cod: "144715", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE/MAFRA/MUNICÍPIO/ ITAIÓPOLIS/EEB SÃO JOÃO BATISTA. AULAS NA DISCIPLINA (1) ENSINO FUNDAMENTAL-ANOS INICIAIS.VESPERTINO." }
    ]
  },
  {
    nome: "EEB Tenente Ary Rauen",
    codigo: "38946",
    pesquisa: "38946-EEB TENENTE ARY RAUEN",
    municipio: "Mafra",
    vagas: [
      { cod: "144379", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 32, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. AULAS NA DISCIPLINA LÍNGUA PORTUGUESA 6 AULAS PERÍODO MATUTINO, 12 AULAS PERÍODO VESPERTINO E 14 AULAS PERÍODO NOTURNO - VAGA VINCULADA FUNÇÃO GRATIFICADA." },
      { cod: "144395", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. AULAS NA DISCIPLINA LÍNGUA PORTUGUESA 14 AULAS PERÍODO MATUTINO E 2 AULAS PERÍODO VESPERTINO - VAGA VINCULADA FUNÇÃO GRATIFICADA." },
      { cod: "144396", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 17, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. AULAS NA DISCIPLINA DE INGLÊS 6 AULAS PERÍODO MATUTINO, 6 AULAS PERÍODO VESPERTINO E 5 AULAS PERÍODO NOTURNO - VAGA VINCULADA FUNÇÃO GRATIFICADA." },
      { cod: "144398", disciplina: "301-MAT-Matemática", aulas: 4, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. AULAS NA DISCIPLINA DE MATEMÁTICA 4 AULAS PERÍODO MATUTINO." },
      { cod: "144399", disciplina: "302-GEO-Geografia", aulas: 4, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. 4 AULAS NA DISCIPLINA DE GEOGRAFIA PERÍODO MATUTINO." },
      { cod: "144400", disciplina: "475-FIS-Física", aulas: 6, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. 6 AULAS NA DISCIPLINA DE FÍSICA PERÍODO MATUTINO." },
      { cod: "144401", disciplina: "628-ATE-Arte", aulas: 31, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. 31 AULAS NA DISCIPLINA DE ARTE 14 AULAS PERÍODO MATUTINO E 17 AULAS PERÍODO VESPERTINO. VAGA VINCULADA - LICENÇA MATERNIDADE." },
      { cod: "144402", disciplina: "628-ATE-Arte", aulas: 3, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. 3 AULAS NA DISCIPLINA DE ARTE PERÍODO NOTURNO. VAGA VINCULADA - LICENÇA MATERNIDADE" },
      { cod: "144404", disciplina: "611-ERE-Ensino Religioso", aulas: 5, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. 5 AULAS NA DISCIPLINA DE ENSINO RELIGIOSO 2 AULAS PERÍODO MATUTINO E 3 AULAS PERÍODO VESPERTINO." },
      { cod: "144407", disciplina: "5520-DMB-Pedagogia", aulas: 16, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. AULAS NA DISCIPLINA DE (LLL) ENSINO FUNDAMENTAL ANOS INICIAIS PERÍODO MATUTINO." },
      { cod: "144408", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 3, obs: "CRE MAFRA - MUNICÍPIO MAFRA - EEB TENENTE ARY RAUEN. 3 AULAS NA DISCIPLINA DE ESPANHOL PERÍODO NOTURNO." }
    ]
  },
  {
    nome: "EEB Valentin Gonçalves Ribeiro",
    codigo: "41351",
    pesquisa: "41351-EEB VALENTIN GONCALVES RIBEIRO",
    municipio: "Mafra",
    vagas: [
      { cod: "144935", disciplina: "513-QUI-Química", aulas: 20, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 20 AULAS NA DISCIPLINA (513) QUÍMICA.(12 MAT E 8 VESP)" },
      { cod: "144937", disciplina: "475-FIS-Física", aulas: 20, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 20 AULAS NA DISCIPLINA 475 - FÍSICA (12 MAT E 8 VESP)" },
      { cod: "144941", disciplina: "437-SOC-Sociologia", aulas: 16, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 16 AULAS NA DISCIPLINA 437 SOCIOLOGIA (9 MAT E 7 VESP)" },
      { cod: "144943", disciplina: "301-MAT-Matemática", aulas: 7, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 7 AULAS NA DISCIPLINA 301 MATEMATICA (2 MAT E 5 VESP)" },
      { cod: "144946", disciplina: "304-HIS-História", aulas: 20, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO VAGA VINCULAFA FUNÇÃO GRATIFICADA COM 20 AULAS NA DISCIPLINA 304 HISTÓRIA (12 MAT E 8 VESP)" },
      { cod: "144947", disciplina: "302-GEO-Geografia", aulas: 12, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO VAGA VINCULAFA FUNÇÃO GRATIFICADA COM 12 AULAS NA DISCIPLINA 302 GEOGRAFIA (6 MAT E 6 VESP)" },
      { cod: "144981", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 17, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO VAGA VINCULAFA FUNÇÃO GRATIFICADA COM 17 AULAS NA DISCIPLINA - 319 INGLES (10 MATUTINO E 7 VESPERTINA)" },
      { cod: "144999", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 2 AULAS NA DISCIPLINA 82 ADMINISTRAÇÃO DE MARKETING (2 MAT)" },
      { cod: "145000", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 2 AULAS NA DISCIPLINA 651 LEGISLAÇÃO APLICADA (2 MAT)" },
      { cod: "145001", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 2 AULAS NA DISCIPLINA 3792 COMPORTAMENTO DO CONSUMIDOR (2 MAT)" },
      { cod: "145002", disciplina: "4553-GEN-Gestão e Negócios A", aulas: 2, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 2 AULAS NA DISCIPLINA 5384 DESIGN GRÁFICO (2 MAT)" },
      { cod: "145006", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 9, obs: "CRE/MAFRA/MONTE CASTELO/EEB VALENTIN GONÇALVES RIBEIRO 9 AULAS NA DISCIPLINA 320 ESPANHOL (5 MAT E 4 VESP)" }
    ]
  },
  {
    nome: "EEB Virgílio Várzea",
    codigo: "40479",
    pesquisa: "40479-EEB VIRGILIO VARZEA",
    municipio: "Mafra",
    vagas: [
      { cod: "144450", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 2, obs: "CRE MAFRA - Município de Itaiópolis. Vaga vinculada / Função Gratificada. Matutino: 02 aulas" },
      { cod: "144451", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 30, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Vinculada / Função Gratificada. Matutino: 15 aulas; Vespertino: 05 aulas; Noturno: 10 aulas" },
      { cod: "144455", disciplina: "202-POR-Língua Portuguesa", aulas: 20, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Matutino: 16 aulas; Vespertino: 04 aulas" },
      { cod: "144457", disciplina: "628-ATE-Arte", aulas: 3, obs: "CRE MAFRA - Município de Itaiópolis. Aulas Excedentes. Vespertino: 3 aulas" },
      { cod: "144461", disciplina: "611-ERE-Ensino Religioso", aulas: 10, obs: "CRE MADRA - Município de Itaiópolis. Vaga Excedente. Matutino: 05 aulas; Vespertino: 05 aulas" },
      { cod: "144463", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 32, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Matutino: 13 aulas; Vespertino: 12 aulas; Noturno: 07 aulas" },
      { cod: "144466", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 19, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Matutino: 13 aulas; Noturno: 06 aulas" },
      { cod: "144468", disciplina: "319-LEI-Língua Estrangeira - Inglês", aulas: 12, obs: "CRE MAFRA - Mubicípio de Itaiópolis. Vaga Vinculada / Readaptação até 26/06/2027. Matutino: 06 aulas; Vespertino: 04 aulas; Noturno: 02 aulas" },
      { cod: "144470", disciplina: "401-LPL-Língua Portuguesa e Literatura", aulas: 20, obs: "CRE MAFRA - Município de Itaiópolis. Vaga vinculada / Readaptação até 26/06/2026. Matutino: 05 aulas; Vespertino: 10 aulas; Noturno: 05 aulas" },
      { cod: "144472", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 8, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Vinculada / Readaptação até 26/06/2026. Matutino: 03 aulas; Vespertino: 02 aulas; Noturno: 03 aulas Vaga Tipo Carga Horária Situação Disciplina / Atuação / Ensino Observação / Distribuição" },
      { cod: "144473", disciplina: "320-LEE-Língua Estrangeira - Espanhol", aulas: 9, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Matutino: 05 aulas; Vespertino: 03 aulas; Noturno: 01 aula" },
      { cod: "144474", disciplina: "628-ATE-Arte", aulas: 8, obs: "CRE MAFRA - Município de Itaiópolis. Vaga vinculada: Função Gratificada. Matutino: 8 aulas" },
      { cod: "144477", disciplina: "612-CIE-Ciências", aulas: 3, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Matutino: 03 aulas" },
      { cod: "144480", disciplina: "255-BIL-Biologia", aulas: 14, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Noturno: 14 aulas." },
      { cod: "144484", disciplina: "255-BIL-Biologia", aulas: 18, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Vinculada. Matutino: 09 aulas; Vespertino: 09 aulas" },
      { cod: "144490", disciplina: "302-GEO-Geografia", aulas: 27, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Vinculada / Readaptação até 15/03/2026. Matutino: 21 aulas; Vespertino: 06 aulas" },
      { cod: "144495", disciplina: "513-QUI-Química", aulas: 4, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Excedente. Noturno: 04 aulas." },
      { cod: "144497", disciplina: "513-QUI-Química", aulas: 32, obs: "CRE MAFRA - Município de Itaiópolis. Vaga vinculada / Função Gratificada. Matutino: 16 aulas; Vespertino: 10 aulas; Noturno: 06 aulas" },
      { cod: "144498", disciplina: "301-MAT-Matemática", aulas: 32, obs: "CRE MAFRA - Município de Itaiópolis. Vaga Vinculada / Função Gratificada. Matutino: 16 aulas; Vespertino: 08 aulas; Noturno: 08 aulas Fonte: Cadastro de Vagas (SISGESC / SED-SC) — 40479 - EEB VIRGILIO VARZEA, Itaiópolis - SC." }
    ]
  }
];

// Lista de escolas de lotação (para o select)
var ESCOLAS_LOTACAO = [
  "CEDUP Licurgo Aleixo Nora",
  "CEJA de Mafra",
  "EEB Tenente Ary Rauen",
  "EEB Manoel Ribeiro",
  "EEB Barão de Antonina",
  "EEB Prof. Maria Paula Feres",
  "EEB Jovino Lima",
  "EEB Dr. Francisco Izabel",
  "EEB Santo Antônio",
  "EEB Monteiro Lobato",
  "EEB Prof. Gustavo Friedrich",
  "EEB Hercílio Buch",
  "EEF Cristo Rei",
  "EEB Virgílio Várzea",
  "EEB Odir Zanelatto",
  "EEB São João Batista",
  "EEB Antônio Blaskowski",
  "EEB Paulo Cristiano Heyse",
  "EEB Amandus Bauer",
  "EEB Alinor Vieira Corte",
  "EEB Manoel Estevão Furtado",
  "EEB Irene Reva Zadorosny",
  "EEB Valentin Gonçalves Ribeiro",
  "EEB Pedro Gonçalves Ribeiro",
  "EIEF Luzia Meiring Nunc Nfoonro",
  "EEB Francisco Nicolau Fuck"
];

// Jornada → aulas mínimas e complementares máximas
var LIMITES = {
  "10": { minAulas: 8, maxCompl: 2 },
  "20": { minAulas: 16, maxCompl: 4 },
  "30": { minAulas: 24, maxCompl: 6 },
  "40": { minAulas: 32, maxCompl: 8 }
};
