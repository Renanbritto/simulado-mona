import type { StudyModule } from "@/types/study";

export const dipGattModule: StudyModule = {
  id: "dip-gatt",
  subject: "dip",
  code: "DIP · Módulo 01",
  title: "Direito Econômico Internacional (GATT / OMC)",
  subtitle:
    "Do Acordo Geral sobre Tarifas e Comércio de 1947 à Organização Mundial do Comércio: princípios, defesa comercial e solução de controvérsias.",
  estimatedMinutes: 35,
  pdfThemeId: "dip-gatt",
  intro:
    "O Direito Internacional Econômico regula as trocas comerciais, financeiras e de investimentos entre Estados. Na prova de Direito Internacional Público, o eixo central desse tema é o sistema multilateral de comércio nascido com o GATT (General Agreement on Tariffs and Trade — Acordo Geral sobre Tarifas e Comércio) em 1947 e institucionalizado com a criação da OMC (Organização Mundial do Comércio) em 1994/1995.",
  sections: [
    {
      id: "gatt-origem",
      number: "1.1",
      title: "Origem Histórica: de Bretton Woods ao GATT 1947 e à OMC",
      summary:
        "Como um acordo provisório sobre tarifas acabou governando o comércio mundial por quase 50 anos até o surgimento da OMC.",
      paragraphs: [
        "Ao fim da Segunda Guerra Mundial, na Conferência de Bretton Woods (1944), as potências buscaram reconstruir a ordem econômica internacional sobre três pilares institucionais: o Fundo Monetário Internacional (FMI), voltado à estabilidade cambial e balanço de pagamentos; o Banco Internacional para Reconstrução e Desenvolvimento (BIRD / Banco Mundial), focado em financiamento e reconstrução; e uma projetada Organização Internacional do Comércio (OIC).",
        "O tratado constitutivo da OIC — a Carta de Havana (1948) — nunca entrou em vigor, principalmente pela recusa do Congresso dos Estados Unidos em ratificá-lo por receio de perda de soberania comercial. Diante desse vácuo, 23 países (entre eles o Brasil) colocaram em aplicação provisória, via Protocolo de Aplicação Provisória, apenas o capítulo tarifário que já havia sido negociado em Genebra: o GATT de 1947.",
        "Durante quase meio século (1947–1994), o GATT funcionou como um acordo multilateral provisório (e não como uma organização internacional dotada de personalidade jurídica própria — seus membros eram chamados de 'Partes Contratantes', não de 'Estados-Membros'). Ele evoluía por meio de Rodadas de Negociação comercial, sendo a mais importante a Rodada Uruguai (1986–1994), encerrada com o Acordo de Marraquexe (1994), que fundou a OMC (em vigor desde 1º de janeiro de 1995) e incorporou o texto atualizado como GATT 1994.",
      ],
      articles: ["Acordo de Marraquexe (1994)", "GATT 1947 / GATT 1994"],
      table: {
        caption: "Quadro Comparativo Clássico de Prova: GATT 1947 vs. OMC (1995)",
        headers: ["Critério", "GATT 1947", "OMC (Acordo de Marraquexe)"],
        rows: [
          [
            "Natureza Jurídica",
            "Acordo multilateral provisório (sem personalidade jurídica internacional própria)",
            "Organização Internacional permanente com personalidade jurídica própria",
          ],
          [
            "Participantes",
            "Partes Contratantes",
            "Estados-Membros (e territórios aduaneiros autônomos, como UE e Hong Kong)",
          ],
          [
            "Abrangência Temática",
            "Apenas comércio de bens (mercadorias)",
            "Bens (GATT 1994), Serviços (GATS) e Propriedade Intelectual (TRIPS)",
          ],
          [
            "Adesão aos Acordos",
            "À la carte (era possível aderir só a alguns códigos da Rodada Tóquio)",
            "Single Undertaking (compromisso único: aceita-se o pacote integral)",
          ],
          [
            "Solução de Controvérsias",
            "Consenso positivo (o país derrotado podia bloquear a adoção do relatório!)",
            "Consenso negativo (o relatório só é barrado se TODOS, inclusive o vencedor, rejeitarem)",
          ],
        ],
      },
      callout: {
        variant: "warning",
        title: "Pegadinha Clássica de Múltipla Escolha",
        body: "O GATT 1947 NÃO foi extinto juridicamente de forma a desaparecer seu texto: suas regras substantivas foram incorporadas ao arcabouço da OMC sob a denominação de GATT 1994 (Anexo 1A do Acordo de Marraquexe). Além disso, o GATT 1947 NÃO possuía personalidade jurídica internacional — quem possui personalidade jurídica é a OMC.",
      },
    },
    {
      id: "gatt-principios",
      number: "1.2",
      title: "Os Princípios Fundamentais do GATT / OMC",
      summary:
        "Não-discriminação (NMF e Tratamento Nacional), consolidação tarifária, proibição de restrições quantitativas e transparência.",
      paragraphs: [
        "Todo o edifício normativo do GATT/OMC repousa sobre princípios destinados a garantir previsibilidade, redução progressiva de barreiras e igualdade competitiva no comércio internacional. Em provas objetivas, a diferença entre Nação Mais Favorecida (NMF) e Tratamento Nacional é o tópico campeão de cobrança.",
      ],
      bulletPoints: [
        {
          label: "Cláusula da Nação Mais Favorecida — NMF (Art. I do GATT)",
          text: "Impõe igualdade EXTERNA entre parceiros comerciais. Qualquer vantagem, favor, privilégio ou redução tarifária concedida por um Membro a um produto originário de qualquer país deve ser estendida imediata e incondicionalmente a produtos similares de TODOS os demais Membros. Exceções legítimas: (a) blocos regionais — Zonas de Livre Comércio e Uniões Aduaneiras como o Mercosul e a UE (Art. XXIV do GATT); e (b) Cláusula de Habilitação / Sistema Geral de Preferências (SGP), permitindo tratamento mais favorável a países em desenvolvimento.",
        },
        {
          label: "Princípio do Tratamento Nacional (Art. III do GATT)",
          text: "Impõe igualdade INTERNA entre produto importado e produto nacional similar. Uma vez que o produto estrangeiro cruzou a fronteira e recolheu a tarifa aduaneira regular, o Estado não pode aplicar tributos internos maiores (ex: IPI/ICMS mais alto) nem regulamentos mais gravosos do que os aplicados ao produto nacional similar, de modo a não proteger a produção doméstica.",
        },
        {
          label: "Consolidação Tarifária / Previsibilidade (Art. II do GATT)",
          text: "Cada Membro registra suas tarifas máximas em 'Listas de Concessões' (tarifas consolidadas ou bound tariffs). O Estado pode cobrar menos (tarifa aplicada), mas NÃO pode elevar a tarifa acima do teto consolidado sem renegociar e compensar os parceiros afetados.",
        },
        {
          label: "Proibição Geral de Restrições Quantitativas (Art. XI do GATT)",
          text: "Em regra, são proibidas cotas, proibições de importação/exportação ou licenças restritivas. A proteção comercial admitida pelo sistema deve ocorrer preferencialmente via tarifas aduaneiras (que são transparentes e negociáveis), e não via barreiras quantitativas.",
        },
        {
          label: "Transparência (Art. X do GATT)",
          text: "Leis, regulamentos, decisões judiciais e medidas administrativas relacionadas ao comércio exterior devem ser publicados prontamente, permitindo que governos e operadores econômicos conheçam as regras antes de sua aplicação.",
        },
      ],
      articles: [
        "Art. I GATT (NMF)",
        "Art. II GATT (Consolidação)",
        "Art. III GATT (Tratamento Nacional)",
        "Art. X GATT (Transparência)",
        "Art. XI GATT (Restrições Quantitativas)",
        "Art. XXIV GATT (Blocos Regionais)",
      ],
      callout: {
        variant: "tip",
        title: "Macete Definitivo: NMF vs. Tratamento Nacional",
        body: "NMF (Art. I) = NA FRONTEIRA, comparando País Estrangeiro A com País Estrangeiro B (não discriminar entre parceiros). Tratamento Nacional (Art. III) = DENTRO DO PAÍS, comparando Produto Estrangeiro já nacionalizado com Produto Nacional similar.",
      },
    },
    {
      id: "gatt-excecoes",
      number: "1.3",
      title: "Exceções Gerais (Art. XX) e Segurança Nacional (Art. XXI)",
      summary:
        "Quando um Estado pode restringir legitimamente o comércio para proteger a saúde, o meio ambiente ou sua segurança — e o filtro do chapeau.",
      paragraphs: [
        "O GATT reconhece que o livre comércio não é um valor absoluto acima da vida, da saúde pública, do meio ambiente ou da segurança estatal. Por isso, o Art. XX traz um rol taxativo de Exceções Gerais que autorizam medidas restritivas ao comércio, desde que cumpram um teste rigoroso em duas etapas desenvolvido pela jurisprudência da OMC.",
        "Na primeira etapa, a medida deve se enquadrar em uma das alíneas do Art. XX — as mais cobradas são: alínea (a) moral pública; alínea (b) proteção da vida ou saúde humana, animal ou vegetal; e alínea (g) conservação de recursos naturais exauríveis (desde que acompanhada de restrições à produção ou consumo domésticos).",
        "Na segunda etapa, a medida precisa passar pelo teste do 'chapeau' (caput do Art. XX): ela não pode ser aplicada de modo a constituir discriminação arbitrária ou injustificável entre países onde prevaleçam as mesmas condições, nem configurar uma restrição disfarçada ao comércio internacional.",
        "Já o Art. XXI prevê a Exceção de Segurança Nacional, autorizando medidas consideradas necessárias pelo Estado para proteger interesses essenciais de segurança (materiais fissionáveis, comércio de armas, tempos de guerra ou grave emergência nas relações internacionais, ou cumprimento de sanções do Conselho de Segurança da ONU).",
      ],
      articles: ["Art. XX GATT (Exceções Gerais)", "Art. XXI GATT (Segurança Nacional)"],
    },
    {
      id: "gatt-defesa",
      number: "1.4",
      title: "Medidas de Defesa Comercial: Antidumping, Compensatórias e Salvaguardas",
      summary:
        "Os três remédios comerciais do sistema GATT/OMC — saiba diferenciar práticas desleais de comércio leal.",
      paragraphs: [
        "Outro tema recorrente em provas de múltipla escolha são os instrumentos de Defesa Comercial (trade remedies). Eles permitem que um Estado imponha temporariamente sobretaxas ou restrições quando a indústria nacional sofre dano por conta de importações. O segredo para acertar toda questão é separar o que combate prática DESLEAL (dumping e subsídios) do que responde a um surto de comércio LEAL (salvaguardas).",
      ],
      table: {
        caption: "Os 3 Remédios de Defesa Comercial da OMC",
        headers: ["Instrumento", "Natureza da Prática", "Quem Pratica", "Requisitos & Medida Aplicada"],
        rows: [
          [
            "Antidumping (Art. VI GATT)",
            "Prática comercial DESLEAL",
            "Empresas privadas estrangeiras (exportam abaixo do 'valor normal' praticado no mercado de origem)",
            "Exige 3 elementos: (1) Dumping + (2) Dano material à indústria doméstica + (3) Nexo causal. Aplica-se direito antidumping limitado à margem de dumping.",
          ],
          [
            "Medidas Compensatórias (Art. XVI GATT / Acordo SMC)",
            "Prática comercial DESLEAL",
            "Governo estrangeiro (concede subsídios específicos proibidos ou acionáveis)",
            "Subsídios proibidos (ligados à exportação ou conteúdo local) ou acionáveis com dano. Aplica-se direito compensatório para neutralizar o subsídio.",
          ],
          [
            "Salvaguardas (Art. XIX GATT)",
            "Comércio LEAL (válvula de escape)",
            "Não há conduta ilícita — apenas aumento súbito, imprevisto e expressivo de importações",
            "Exige 'prejuízo grave' (mais rigoroso que dano material). Medida temporária, aplicada em regra de forma não seletiva (NMF) a todas as origens, para permitir reestruturação da indústria local.",
          ],
        ],
      },
      articles: [
        "Art. VI GATT (Antidumping)",
        "Art. XVI GATT (Subsídios)",
        "Art. XIX GATT (Salvaguardas)",
      ],
      callout: {
        variant: "info",
        title: "Atenção ao sujeito: Dumping × Subsídio",
        body: "Quem pratica DUMPING é a empresa exportadora (preço abaixo do valor normal). Quem concede SUBSÍDIO é o Estado/Governo (contribuição financeira estatal que confere benefício). E na SALVAGUARDA ninguém agiu de forma desleal!",
      },
    },
    {
      id: "gatt-osc",
      number: "1.5",
      title: "O Órgão de Solução de Controvérsias da OMC (OSC / DSB)",
      summary:
        "A 'joia da coroa' da OMC: etapas do procedimento, consenso negativo e retaliação cruzada.",
      paragraphs: [
        "O Entendimento sobre Regras e Procedimentos que Regem a Solução de Controvérsias (ESC / DSU — Anexo 2 do Acordo de Marraquexe) criou o mais efetivo sistema jurisdicional do comércio mundial. Somente Estados-Membros da OMC possuem legitimidade ativa e passiva (empresas privadas não podem acionar diretamente o OSC, devendo provocar seu próprio governo).",
        "O procedimento é estruturado em etapas claras e céleres: (1) Consultas bilaterais obrigatórias (prazo de 60 dias) — fase diplomática para tentativa de acordo amigável; (2) Estabelecimento de um Painel (Grupo Especial), composto geralmente por 3 especialistas independentes que analisam fatos e direito e emitem um relatório; (3) Recurso ao Órgão de Apelação (Appellate Body), órgão permanente de 7 membros que revisa exclusivamente questões de direito; (4) Adoção do relatório pelo OSC sob a regra do CONSENSO NEGATIVO (o relatório é automaticamente adotado, salvo se TODOS os membros — inclusive o vencedor — votarem contra); e (5) Implementação ou, em caso de descumprimento, autorização de suspensão de concessões (retaliação comercial, inclusive retaliação cruzada em setores como serviços ou propriedade intelectual).",
      ],
      articles: ["ESC / DSU (Anexo 2 da OMC)", "Art. 22 DSU (Retaliação Cruzada)"],
      callout: {
        variant: "warning",
        title: "Nota de Atualidade para Prova",
        body: "Desde dezembro de 2019, o Órgão de Apelação da OMC encontra-se paralisado por bloqueio dos EUA à nomeação de novos membros (falta de quórum mínimo de 3 árbitros). Como solução temporária entre membros interessados (incluindo Brasil e UE), foi criado o MPIA (Acordo Multipartidário Provisório de Apelação Arbitral, baseado no Art. 25 do DSU).",
      },
    },
  ],
  cases: [
    {
      id: "caso-pneus",
      title: "Caso dos Pneus Reformados (Brasil × União Europeia)",
      subtitle: "Proteção ambiental e saúde pública (Art. XX) vs. Proibição de restrições quantitativas (Art. XI)",
      category: "GATT / OMC",
      year: "2005–2007",
      organ: "OSC / OMC (DS332)",
      parties: "União Europeia (Reclamante) × Brasil (Demandado)",
      facts:
        "O Brasil proibiu a importação de pneus recauchutados/reformados alegando que eles possuem vida útil mais curta, gerando acúmulo de resíduos de difícil descarte que favorecem criadouros do mosquito transmissor da dengue e incêndios tóxicos. Entretanto, por força de um laudo arbitral do Mercosul, o Brasil abriu exceção permitindo a importação de pneus reformados originários de países do Mercosul (especialmente Uruguai).",
      legalIssue:
        "A proibição brasileira violava o Art. XI do GATT (proibição de restrições quantitativas) ou estava justificada pela exceção de proteção à saúde e vida humana, animal e vegetal do Art. XX(b)?",
      decision:
        "O Painel e o Órgão de Apelação reconheceram que a proibição de pneus reformados era, em princípio, NECESSÁRIA e legítima sob o Art. XX(b) para proteger a saúde pública e o meio ambiente. Contudo, o Órgão de Apelação condenou o Brasil na etapa do CHAPEAU do Art. XX: a exceção aberta ao Mercosul (e liminares judiciais internas permitindo pneus usados) gerava discriminação arbitrária e injustificável desconectada do objetivo ambiental.",
      examTakeaway:
        "Caso brasileiro nº 1 sobre o teste em duas etapas do Art. XX do GATT: uma medida ambiental legítima pode ser condenada se falhar no chapeau por discriminação incoerente com o objetivo protetivo!",
      articles: ["Art. XI GATT", "Art. XX(b) GATT", "Chapeau do Art. XX"],
    },
    {
      id: "caso-algodao",
      title: "Contencioso do Algodão (Brasil × Estados Unidos)",
      subtitle: "Subsídios agrícolas proibidos e autorização histórica de retaliação cruzada",
      category: "GATT / OMC",
      year: "2002–2014",
      organ: "OSC / OMC (DS267)",
      parties: "Brasil (Reclamante) × Estados Unidos (Demandado)",
      facts:
        "O Brasil questionou bilhões de dólares em subsídios domésticos e garantias de crédito à exportação concedidos pelos EUA aos seus produtores de algodão, argumentando que tais subsídios deprimiam artificialmente os preços internacionais e causavam grave prejuízo aos exportadores brasileiros.",
      legalIssue:
        "Os programas norte-americanos violavam o Acordo sobre Agricultura e o Acordo sobre Subsídios e Medidas Compensatórias (SMC) da OMC?",
      decision:
        "O Brasil obteve vitória histórica no Painel e no Órgão de Apelação. Diante da demora dos EUA em cumprir a decisão, a OMC autorizou o Brasil a aplicar contramedidas de US$ 829 milhões/ano, incluindo a RETALIAÇÃO CRUZADA (suspensão de direitos de propriedade intelectual — TRIPS — e serviços). Sob pressão dessa autorização, os EUA negociaram acordo com o Brasil prevendo repasses ao Instituto Brasileiro do Algodão (IBA) e reforma na Farm Bill.",
      examTakeaway:
        "Demonstra a eficácia real do OSC da OMC (país em desenvolvimento vencendo superpotência) e ilustra na prática o instituto da retaliação cruzada (Art. 22.3 do DSU).",
      articles: ["Acordo SMC", "Art. 22 DSU (Retaliação Cruzada)"],
    },
    {
      id: "caso-embraer",
      title: "Caso Embraer × Bombardier (Brasil × Canadá)",
      subtitle: "Disputa bilateral sobre subsídios à exportação no setor aeronáutico",
      category: "GATT / OMC",
      year: "1996–2002",
      organ: "OSC / OMC (DS46 e DS70)",
      parties: "Brasil × Canadá (ações recíprocas)",
      facts:
        "O Canadá questionou o programa brasileiro PROEX (equalização de taxas de juros no financiamento de exportações da Embraer), enquanto o Brasil contestou programas canadenses de apoio financeiro à fabricante Bombardier.",
      legalIssue:
        "Os financiamentos estatais configuravam subsídios proibidos à exportação sob o Art. 3.1(a) do Acordo sobre Subsídios e Medidas Compensatórias (SMC)?",
      decision:
        "A OMC considerou que partes de ambos os programas violavam as regras contra subsídios proibidos à exportação, exigindo que o Brasil reformulasse o PROEX para alinhá-lo às taxas de referência internacionais (CIRR/OCDE) e que o Canadá ajustasse seus programas de fomento.",
      examTakeaway:
        "Clássico exemplo de subsídios proibidos ('caixa vermelha') — aqueles condicionados ao desempenho exportador — e de como empresas privadas dependem de seus Estados para litigar na OMC.",
      articles: ["Art. 3º Acordo SMC", "Art. XVI GATT"],
    },
    {
      id: "caso-camaroes",
      title: "Caso Camarões–Tartarugas (EUA × Índia, Malásia, Paquistão e Tailândia)",
      subtitle: "Interpretação evolutiva de 'recursos naturais exauríveis' e unilateralismo ambiental",
      category: "GATT / OMC",
      year: "1998",
      organ: "OSC / OMC (DS58)",
      parties: "Índia, Malásia, Paquistão e Tailândia × Estados Unidos",
      facts:
        "Os EUA proibiram a importação de camarões pescados por países que não exigissem o uso de dispositivos de exclusão de tartarugas marinhas (TEDs) nas redes de pesca, visando proteger espécies ameaçadas.",
      legalIssue:
        "Espécies vivas (tartarugas marinhas) são 'recursos naturais exauríveis' para fins do Art. XX(g) do GATT? Os EUA podiam impor unilateralmente seu padrão regulatório a outros países?",
      decision:
        "O Órgão de Apelação decidiu que o conceito de 'recursos naturais exauríveis' é evolutivo e inclui recursos vivos (tartarugas). Assim, a medida passou pela alínea (g). Porém, os EUA perderam no CHAPEAU do Art. XX porque impuseram uma medida rígida e unilateral sem negociar seriamente acordos multilaterais com os países asiáticos e concedendo prazos desiguais em relação aos países do Caribe.",
      examTakeaway:
        "Paradigma mundial de interpretação do Art. XX(g) e da vedação a medidas unilaterais discriminatórias no comércio internacional.",
      articles: ["Art. XI GATT", "Art. XX(g) GATT", "Chapeau do Art. XX"],
    },
  ],
  quickReview: {
    title: "Resumo Relâmpago para Revisar Antes da Prova",
    points: [
      "GATT 1947 = acordo provisório apenas sobre BENS, sem personalidade jurídica e com consenso positivo.",
      "OMC (Marraquexe, 1994 / vigor 1995) = Organização Internacional com personalidade jurídica, Single Undertaking, abrange Bens (GATT 94), Serviços (GATS) e Propriedade Intelectual (TRIPS), e decide por CONSENSO NEGATIVO.",
      "NMF (Art. I) = igualdade entre países estrangeiros (exceções: blocos do Art. XXIV e SGP). Tratamento Nacional (Art. III) = igualdade interna entre produto importado e produto nacional.",
      "Art. XI = proíbe restrições quantitativas (cotas). Art. XX = exceções gerais (teste em 2 etapas: alínea + chapeau).",
      "Antidumping (empresa vende abaixo do valor normal) e Compensatória (governo subsidia) = práticas DESLEAIS. Salvaguarda (surto imprevisto com prejuízo grave) = comércio LEAL.",
    ],
  },
};

export const dipConflitosModule: StudyModule = {
  id: "dip-conflitos",
  subject: "dip",
  code: "DIP · Módulo 02",
  title: "Resolução Pacífica de Conflitos Internacionais",
  subtitle:
    "Princípios da Carta da ONU, meios diplomáticos, arbitragem, Corte Internacional de Justiça e análise detalhada dos casos clássicos.",
  estimatedMinutes: 40,
  pdfThemeId: "dip-conflitos",
  intro:
    "A obrigação de resolver controvérsias internacionais por meios pacíficos é um dos pilares do Direito Internacional Público contemporâneo. Em provas de múltipla escolha, a banca costuma testar tanto a classificação precisa dos meios (diplomáticos × jurisdicionais × coercitivos) quanto o enquadramento de casos históricos e jurisprudenciais emblemáticos.",
  sections: [
    {
      id: "conflitos-onu",
      number: "2.1",
      title: "Fundamento Jurídico na Carta da ONU e Livre Escolha dos Meios",
      summary:
        "Art. 2º (§3º e §4º), Art. 33 da Carta da ONU, princípio do consentimento estatal e diferença entre Capítulo VI e Capítulo VII.",
      paragraphs: [
        "Até o século XX, a guerra era vista como um instrumento lícito de política externa. Após o Pacto Briand-Kellogg (1928) e, definitivamente, com a Carta da ONU (1945), consolidou-se a proibição geral da ameaça ou do uso da força (Art. 2º, §4º) — admitindo-se apenas duas exceções clássicas: a legítima defesa individual ou coletiva (Art. 51) e a ação coercitiva autorizada pelo Conselho de Segurança sob o Capítulo VII.",
        "Como corolário direto dessa proibição, o Art. 2º, §3º da Carta da ONU estabelece o dever cogente de todos os Estados resolverem suas controvérsias internacionais por meios pacíficos, de modo que não sejam ameaçadas a paz, a segurança internacional e a justiça.",
        "O Art. 33 da Carta da ONU lista os principais meios pacíficos: negociação, inquérito, mediação, conciliação, arbitragem, solução judicial, recurso a entidades ou acordos regionais, ou qualquer outro meio pacífico à escolha das partes. Trata-se de um ROL EXEMPLIFICATIVO que consagra o Princípio da Livre Escolha dos Meios: em razão da igualdade soberana, nenhum Estado pode ser obrigado a submeter um litígio a determinado meio ou tribunal sem o seu consentimento.",
        "Atenção ao papel do Conselho de Segurança da ONU (CSNU): no Capítulo VI (Solução Pacífica de Controvérsias), o CSNU pode investigar situações e RECOMENDAR procedimentos ou termos de solução (resoluções não vinculantes). Já no Capítulo VII (Ameaça à Paz, Ruptura da Paz e Ato de Agressão), o CSNU pode adotar decisões OBRIGATÓRIAS, incluindo sanções econômicas (Art. 41) ou uso da força (Art. 42).",
      ],
      articles: [
        "Art. 2º, §3º e §4º Carta da ONU",
        "Art. 33 Carta da ONU",
        "Capítulo VI (Arts. 33–38) vs. Capítulo VII (Arts. 39–51)",
        "Art. 4º, VII CF/88 (Princípio brasileiro)",
      ],
      callout: {
        variant: "article",
        title: "Conexão com a Constituição Brasileira",
        body: "O Art. 4º, inciso VII da Constituição Federal de 1988 consagra expressamente a 'solução pacífica dos conflitos' como princípio que rege a República Federativa do Brasil em suas relações internacionais.",
      },
    },
    {
      id: "conflitos-diplomaticos",
      number: "2.2",
      title: "Meios Diplomáticos (ou Políticos)",
      summary:
        "Soluções negociadas e flexíveis cuja característica comum é NÃO produzirem decisão juridicamente obrigatória (vinculante).",
      paragraphs: [
        "Nos meios diplomáticos (também chamados de políticos), as partes mantêm amplo controle sobre o desfecho do conflito. Eles buscam uma composição satisfatória com base em critérios políticos, de conveniência ou equidade, e NÃO resultam em sentença obrigatória. A grande diferença entre eles está no grau de participação do terceiro interveniente.",
      ],
      table: {
        caption: "Quadro Cirúrgico dos Meios Diplomáticos (Campeão de Prova!)",
        headers: ["Meio Diplomático", "Há Terceiro?", "Papel do Terceiro", "Resultado / Força Jurídica"],
        rows: [
          [
            "Negociação Direta",
            "Não",
            "Apenas os Estados envolvidos dialogam diretamente (via diplomacia ou cúpulas)",
            "Se houver êxito, resulta em acordo/tratado; meio mais frequente e rápido.",
          ],
          [
            "Bons Ofícios",
            "Sim (Estado, OI ou personalidade)",
            "APENAS aproxima as partes e facilita o diálogo. NÃO participa das discussões nem propõe solução!",
            "Reaproximação diplomática; estritamente não vinculante.",
          ],
          [
            "Mediação",
            "Sim (Mediador aceito pelas partes)",
            "Participa ATIVAMENTE das negociações e PROPÕE bases ou soluções para o litígio.",
            "Proposta de acordo NÃO vinculante (só vincula se as partes aceitarem).",
          ],
          [
            "Inquérito / Investigação",
            "Sim (Comissão de Inquérito)",
            "Apura EXCLUSIVAMENTE os FATOS controvertidos de modo imparcial (fact-finding). Não julga direito nem sugere solução.",
            "Relatório fático não vinculante, que prepara o terreno para acordo posterior.",
          ],
          [
            "Conciliação",
            "Sim (Comissão de Conciliação)",
            "Analisa os FATOS e o DIREITO e apresenta relatório formal recomendando uma solução.",
            "Relatório NÃO vinculante (mais formal que a mediação, mas sem força de sentença).",
          ],
        ],
      },
      callout: {
        variant: "warning",
        title: "Diferença Clássica que Derruba Candidatos",
        body: "BONS OFÍCIOS × MEDIAÇÃO: nos Bons Ofícios o terceiro é um 'ponteiro' discreto que só coloca as partes na mesma sala (não opina nem propõe solução). Na Mediação o terceiro senta à mesa e propõe soluções! Já INQUÉRITO × CONCILIAÇÃO: o Inquérito só apura FATOS; a Conciliação apura fatos + direito e sugere solução (mas ainda sem força vinculante!).",
      },
    },
    {
      id: "conflitos-jurisdicionais",
      number: "2.3",
      title: "Meios Jurisdicionais: Arbitragem Internacional e Solução Judicial",
      summary:
        "Decisões fundamentadas no Direito Internacional com força obrigatória, definitiva e vinculante (coisa julgada).",
      paragraphs: [
        "Nos meios jurisdicionais, as partes transferem a resolução da controvérsia a um terceiro imparcial (árbitro ou corte) que decide com base no Direito Internacional (ou por equidade — ex aequo et bono — somente se as partes autorizarem expressamente). A decisão tem caráter OBRIGATÓRIO e vinculante.",
        "1. ARBITRAGEM INTERNACIONAL: É um meio jurisdicional (embora não-judicial, pois não integra corte permanente pré-constituída). Os próprios Estados escolhem os árbitros, o procedimento e o direito aplicável. Surge por meio de um 'compromisso arbitral' (firmado após o surgimento do litígio) ou de uma 'cláusula compromissória' (inserida previamente em um tratado). A Corte Permanente de Arbitragem (CPA), criada nas Convenções de Haia (1899/1907), não é um tribunal fixo, mas uma lista de árbitros e estrutura administrativa. A decisão chama-se LAUDO ARBITRAL (ou sentença arbitral): é obrigatório, definitivo e irrecorrível quanto ao mérito (admitindo apenas pedidos de interpretação, revisão por fato novo ou arguição de nulidade por excesso de poder/corrupção).",
        "2. SOLUÇÃO JUDICIAL (CORTES PERMANENTES): Realizada por tribunais pré-constituídos, permanentes, com regras processuais e quadro de juízes já fixados antes do conflito. O órgão paradigmático é a CORTE INTERNACIONAL DE JUSTIÇA (CIJ), sediada em Haia (Países Baixos), principal órgão judiciário da ONU, composta por 15 juízes eleitos pela AGNU e pelo CSNU para mandatos de 9 anos (renovação de 1/3 a cada 3 anos, permitida reeleição).",
      ],
      bulletPoints: [
        {
          label: "Competência Contenciosa da CIJ (Art. 34 do Estatuto)",
          text: "SOMENTE ESTADOS podem ser partes em processos contenciosos perante a CIJ! Indivíduos, empresas e Organizações Internacionais NÃO podem litigar como autor ou réu na CIJ. A sentença é definitiva, inapelável e obrigatória apenas entre as partes e para o caso específico (Art. 59 do Estatuto — sem efeito erga omnes automático).",
        },
        {
          label: "Como um Estado aceita a jurisdição da CIJ (Art. 36)",
          text: "(a) Compromisso especial pós-conflito; (b) Cláusula compromissória em tratado vigente; (c) Cláusula Facultativa de Jurisdição Obrigatória — Art. 36(2) (também chamada 'Cláusula Raul Fernandes', idealizada pelo jurista brasileiro: o Estado declara unilateralmente aceitar a jurisdição da CIJ sob condição de reciprocidade — nota: o Brasil atualmente NÃO adota a cláusula facultativa); (d) Forum prorogatum (aceitação tácita/posterior pelo réu).",
        },
        {
          label: "Competência Consultiva da CIJ (Art. 96 Carta da ONU)",
          text: "A CIJ emite Pareceres Consultivos (não vinculantes, mas de altíssima autoridade jurídica) quando solicitados pela Assembleia Geral, pelo Conselho de Segurança ou por órgãos/agências especializadas da ONU autorizados. Estados NÃO podem pedir parecer consultivo diretamente!",
        },
        {
          label: "Outros Tribunais Internacionais (Cuidado para não confundir!)",
          text: "• TIDM (Hamburgo): Tribunal Internacional do Direito do Mar (Convenção de Montego Bay, 1982). • OSC/OMC: controvérsias comerciais interestatais. • Corte Interamericana de Direitos Humanos (San José): violações de direitos humanos imputadas a Estados. • Tribunal Penal Internacional — TPI (Estatuto de Roma, Haia): julga INDIVÍDUOS por genocídio, crimes contra a humanidade, crimes de guerra e agressão — NÃO resolve conflitos entre Estados!",
        },
      ],
      articles: [
        "Arts. 34, 36(2), 38 e 59 Estatuto da CIJ",
        "Art. 92–96 Carta da ONU",
        "Convenções de Haia de 1899 e 1907 (CPA)",
      ],
      callout: {
        variant: "tip",
        title: "Diferença Essencial: CIJ × TPI",
        body: "Ambos ficam em Haia, mas são completamente diferentes! A CIJ é órgão da ONU e julga ESTADOS (responsabilidade estatal/conflitos interestatais). O TPI é independente da ONU (Estatuto de Roma) e julga INDIVÍDUOS (responsabilidade penal individual por crimes graves).",
      },
    },
    {
      id: "conflitos-coercitivos",
      number: "2.4",
      title: "Meios Coercitivos Não-Bélicos (Para Não Errar na Classificação)",
      summary:
        "Medidas de pressão unilateral sem uso de força armada: retorsão, represália (contramedidas), embargo e boicote.",
      paragraphs: [
        "Embora distintos dos meios propriamente pacíficos do Art. 33, os manuais de Direito Internacional Público estudam os meios coercitivos (ou compulsórios) sem emprego de força armada logo após o tema — e as provas adoram misturá-los nas alternativas!",
      ],
      bulletPoints: [
        {
          label: "Retorsão",
          text: "Medida inamistosa e de pressão, porém INTERNACIONALMENTE LÍCITA, adotada em resposta a ato igualmente lícito (mas prejudicial) de outro Estado. Ex.: rompimento de relações diplomáticas, declaração de diplomata como persona non grata, suspensão de ajuda externa voluntária ou aumento tarifário dentro dos limites consolidados.",
        },
        {
          label: "Represália (hoje chamada de Contramedida)",
          text: "Ato que seria EM TESE ILÍCITO pelo Direito Internacional, mas que tem sua ilicitude excluída por ser resposta temporária, necessária e PROPORCIONAL a um ato ilícito prévio cometido por outro Estado, visando fazê-lo cumprir sua obrigação. NUNCA pode envolver uso da força armada nem violar direitos humanos fundamentais ou normas de jus cogens.",
        },
        {
          label: "Embargo",
          text: "Proibição governamental de comércio (importação/exportação) ou retenção de navios/bens vinculados a determinado Estado estrangeiro (ex.: embargo comercial ou de armas decretado pelo CSNU).",
        },
        {
          label: "Boicote",
          text: "Interrupção deliberada de relações comerciais, esportivas ou culturais — tradicionalmente iniciada por particulares/sociedade civil, mas podendo ser estimulada pelo Estado.",
        },
      ],
      articles: ["Arts. 49–54 Projeto da CDI sobre Responsabilidade Internacional dos Estados"],
    },
  ],
  cases: [
    {
      id: "caso-corfu",
      title: "Caso do Estreito de Corfu (Reino Unido × Albânia)",
      subtitle: "Primeiro caso contencioso da CIJ: minas navais, responsabilidade do Estado e forum prorogatum",
      category: "Solução Judicial (CIJ)",
      year: "1949",
      organ: "Corte Internacional de Justiça (CIJ)",
      parties: "Reino Unido × Albânia",
      facts:
        "Em 1946, dois destróieres britânicos que atravessavam o Estreito de Corfu (em águas territoriais albanesas) colidiram com minas submarinas, resultando na morte de 44 marinheiros e graves avarias. Posteriormente, a Marinha britânica realizou unilateralmente uma operação de varredura de minas em águas albanesas sem consentimento da Albânia.",
      legalIssue:
        "(1) A Albânia era internacionalmente responsável pelas explosões mesmo sem prova direta de que ela própria colocou as minas? (2) A varredura britânica unilateral violou a soberania albanesa? (3) A CIJ tinha jurisdição após carta da Albânia aceitando comparecer?",
      decision:
        "A CIJ decidiu que a Albânia tinha conhecimento da existência do campo minado e o dever (por considerações elementares de humanidade e liberdade marítima) de notificar a navegação internacional; logo, foi condenada a indenizar o Reino Unido. Contudo, a CIJ também condenou o Reino Unido por violar a soberania albanesa ao realizar a operação de desminagem sem consentimento (não existe 'direito de intervenção' para coletar provas). A jurisdição inicial foi firmada via forum prorogatum.",
      examTakeaway:
        "Primeiro julgado da CIJ! Fixou o dever estatal de não permitir que seu território seja usado contra direitos de outros Estados, rejeitou a autodefesa/intervenção unilateral abusiva e ilustrou o forum prorogatum.",
      articles: ["Art. 36 Estatuto da CIJ", "Princípio da Soberania Territorial"],
    },
    {
      id: "caso-nicaragua",
      title: "Caso das Atividades Militares e Paramilitares na Nicarágua (Nicarágua × EUA)",
      subtitle: "Proibição do uso da força, não-intervenção e Cláusula Facultativa da CIJ",
      category: "Solução Judicial (CIJ)",
      year: "1986",
      organ: "Corte Internacional de Justiça (CIJ)",
      parties: "Nicarágua × Estados Unidos",
      facts:
        "Os Estados Unidos financiaram, treinaram e equiparam grupos paramilitares ('Contras') contra o governo sandinista da Nicarágua, além de minarem portos nicaraguenses. A Nicarágua acionou a CIJ invocando a Cláusula Facultativa de Jurisdição Obrigatória (Art. 36.2). Os EUA contestaram a jurisdição e retiraram-se do processo na fase de mérito.",
      legalIssue:
        "Mesmo com reserva norte-americana impedindo a aplicação de tratados multilaterais (como a Carta da ONU), a CIJ poderia julgar os EUA com base no Direito Internacional Costumeiro? O apoio aos Contras constituía legítima defesa coletiva?",
      decision:
        "A CIJ afirmou sua jurisdição e condenou os EUA com base no DIREITO INTERNACIONAL COSTUMEIRO: a proibição do uso da força e o princípio da não-intervenção existem autonomamente no costume internacional (paralelamente à Carta da ONU). Rejeitou a tese de legítima defesa coletiva (pois não houve 'ataque armado' prévio da Nicarágua contra El Salvador que justificasse a resposta americana) e estabeleceu o rigoroso teste do 'controle efetivo' para atribuição de atos de paramilitares.",
      examTakeaway:
        "Caso mais cobrado sobre uso da força na CIJ! Prova que o costume internacional coexiste com tratados (mesma norma pode ter dupla fonte), define limites estritos da legítima defesa (exige 'ataque armado') e mostra a aplicação do Art. 36(2) do Estatuto.",
      articles: ["Art. 2º, §4º e Art. 51 Carta da ONU", "Art. 36(2) e Art. 38 Estatuto da CIJ"],
    },
    {
      id: "caso-palmas",
      title: "Questão de Palmas / Missões (Brasil × Argentina)",
      subtitle: "Marco histórico da arbitragem internacional na formação das fronteiras brasileiras",
      category: "Arbitragem Internacional",
      year: "1895",
      organ: "Árbitro: Presidente Grover Cleveland (EUA)",
      parties: "Brasil × Argentina",
      facts:
        "Brasil e Argentina disputavam uma extensa faixa territorial de cerca de 30.000 km² (atual oeste de Santa Catarina e sudoeste do Paraná) devido a divergências sobre quais rios delimitavam os antigos tratados coloniais de Madri (1750) e Santo Ildefonso (1777). Após décadas de impasse diplomático, os dois países firmaram compromisso arbitral submetendo a controvérsia ao presidente norte-americano Grover Cleveland.",
      legalIssue:
        "A qual Estado pertencia legitimamente o território das Missões/Palmas segundo os títulos históricos e a posse efetiva (uti possidetis)?",
      decision:
        "Graças à memorável defesa documentada pelo Barão do Rio Branco (demonstrando a posse efetiva e contínua de população brasileira e a identificação correta dos rios Peperi-Guaçu e Santo Antônio), o laudo arbitral deu ganho integral de causa ao Brasil. A Argentina respeitou integralmente o laudo. O Brasil repetiu o êxito arbitral na Questão do Amapá (1900, árbitro Suíça) e parcialmente na Questão do Pirara (1904, árbitro Rei da Itália).",
      examTakeaway:
        "Principal exemplo brasileiro de ARBITRAGEM INTERNACIONAL bem-sucedida, demonstrando a obrigatoriedade do laudo arbitral e a consolidação pacífica das fronteiras nacionais.",
      articles: ["Art. 33 Carta da ONU (Arbitragem)", "Princípio uti possidetis"],
    },
    {
      id: "caso-beagle",
      title: "Conflito do Canal de Beagle (Argentina × Chile)",
      subtitle: "De laudo arbitral rejeitado à mediação papal histórica que evitou uma guerra",
      category: "Mediação",
      year: "1977–1984",
      organ: "Mediação da Santa Sé (Papa João Paulo II / Cardeal Antonio Samorè)",
      parties: "Argentina × Chile",
      facts:
        "Argentina e Chile disputavam a soberania sobre três ilhas estratégicas no extremo sul (Picton, Lennox e Nueva) na boca do Canal de Beagle. Em 1977, um laudo arbitral da Coroa Britânica atribuiu as ilhas ao Chile, mas a ditadura argentina declarou o laudo 'insanavelmente nulo' em 1978, mobilizando tropas para uma guerra iminente.",
      legalIssue:
        "Como desarmar uma crise militar iminente após o fracasso de uma arbitragem e a recusa de cumprimento do laudo por uma das partes?",
      decision:
        "No último instante (dezembro de 1978), os dois países aceitaram a MEDIAÇÃO do Papa João Paulo II (Ato de Montevidéu). A Santa Sé participou ativamente das negociações e formulou uma proposta equilibrada: confirmou a soberania chilena sobre as ilhas, mas reduziu drasticamente a projeção marítima chilena no Atlântico em favor da Argentina (princípio bioceânico). Após plebiscito na Argentina, ambos assinaram o Tratado de Paz e Amizade de 1984.",
      examTakeaway:
        "Exemplo perfeito de MEDIAÇÃO (o mediador atuou ativamente e propôs a fórmula concreta do acordo, diferente dos meros bons ofícios) — e mostra como os meios pacíficos podem ser combinados sucessivamente!",
      articles: ["Art. 33 Carta da ONU (Mediação)"],
    },
    {
      id: "caso-dogger-bank",
      title: "Incidente de Dogger Bank (Reino Unido × Rússia)",
      subtitle: "O exemplo clássico de Comissão de Inquérito (Investigação / Fact-finding)",
      category: "Inquérito / Investigação",
      year: "1904–1905",
      organ: "Comissão Internacional de Inquérito (Convenção de Haia de 1899)",
      parties: "Reino Unido × Império Russo",
      facts:
        "Durante a Guerra Russo-Japonesa, a frota russa do Báltico navegava pelo Mar do Norte (banco de Dogger) e, em meio à neblina, confundiu barcos pesqueiros britânicos com torpedeiros japoneses, abrindo fogo e matando pescadores. A opinião pública britânica exigia guerra imediata contra a Rússia.",
      legalIssue:
        "Havia de fato navios torpedeiros japoneses na área ou ocorreu erro grave da esquadra russa?",
      decision:
        "Com ajuda diplomática da França, Reino Unido e Rússia instituíram a primeira Comissão Internacional de Inquérito prevista na Convenção de Haia de 1899. A comissão apurou os fatos e concluiu que não havia barcos japoneses e que o disparo russo foi injustificável, embora sem intenção hostil deliberada contra o Reino Unido. Com base no relatório fático, a Rússia indenizou as vítimas e a guerra foi evitada.",
      examTakeaway:
        "Exemplo histórico clássico de INQUÉRITO (investigação internacional): a comissão esclarece fatos controversos e 'esfria' a crise política, abrindo caminho para reparação amigável.",
      articles: ["Convenção de Haia de 1899", "Art. 33 Carta da ONU (Inquérito)"],
    },
    {
      id: "caso-mar-norte",
      title: "Casos da Plataforma Continental do Mar do Norte (Alemanha × Dinamarca e Países Baixos)",
      subtitle: "Dever de negociar de boa-fé, formação do costume internacional e equidade",
      category: "Solução Judicial (CIJ) + Negociação",
      year: "1969",
      organ: "Corte Internacional de Justiça (CIJ)",
      parties: "República Federal da Alemanha × Dinamarca e Países Baixos",
      facts:
        "Dinamarca e Países Baixos sustentavam que a delimitação da plataforma continental no Mar do Norte deveria seguir a regra da 'equidistância' (Art. 6º da Convenção de Genebra de 1958), o que prejudicava severamente a Alemanha devido à concavidade de seu litoral. A Alemanha não havia ratificado essa convenção.",
      legalIssue:
        "A regra da equidistância vinculava a Alemanha como norma de costume internacional? Como deveria ser resolvida a delimitação?",
      decision:
        "A CIJ decidiu que a regra da equidistância NÃO havia se tornado costume internacional (reafirmando os dois requisitos do costume: prática estatal reiterada + opinio juris) e, portanto, não obrigava a Alemanha. A Corte determinou que as partes tinham a obrigação jurídica de NEGOCIAR DE BOA-FÉ de modo significativo (e não meramente formal) para chegar a uma delimitação baseada em princípios equitativos.",
      examTakeaway:
        "Conecta dois assuntos favoritos de DIP: (1) elementos do costume internacional (Art. 38 Estatuto CIJ) e (2) o dever de negociação de boa-fé na resolução pacífica de litígios.",
      articles: ["Art. 33 Carta da ONU", "Art. 38 Estatuto da CIJ (Costume Internacional)"],
    },
  ],
  quickReview: {
    title: "Resumo Relâmpago para Revisar Antes da Prova",
    points: [
      "Art. 2º, §3º (dever pacífico) + Art. 2º, §4º (proíbe uso da força) + Art. 33 (rol exemplificativo e livre escolha dos meios).",
      "Meios Diplomáticos (NÃO vinculantes): Negociação (sem 3º), Bons Ofícios (3º só aproxima), Mediação (3º participa e propõe), Inquérito (apenas apura FATOS — ex: Dogger Bank), Conciliação (fatos + direito + relatório não vinculante).",
      "Meios Jurisdicionais (VINCULANTES): Arbitragem (árbitros escolhidos pelas partes, laudo obrigatório — ex: Questão de Palmas) e Solução Judicial (cortes permanentes — ex: CIJ em Corfu e Nicarágua).",
      "CIJ (Haia, órgão da ONU): 15 juízes; contencioso SÓ PARA ESTADOS; consultivo SÓ para órgãos/agências da ONU; Cláusula Facultativa = Art. 36(2) (Cláusula Raul Fernandes).",
      "TPI julga INDIVÍDUOS por crimes internacionais; CIJ julga ESTADOS. Retorsão = ato inamistoso LÍCITO; Represália/Contramedida = ato em tese ILÍCITO justificado por ilícito anterior (sem uso da força!).",
    ],
  },
};

export const dipModules: StudyModule[] = [dipGattModule, dipConflitosModule];
