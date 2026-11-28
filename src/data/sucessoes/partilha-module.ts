import type { StudyModule } from "@/types/study";

export const sucessoesPartilhaModule: StudyModule = {
  id: "sucessoes-partilha",
  subject: "sucessoes",
  code: "Sucessões · Apostila Completa",
  title: "Partilha de Bens e Inventário (Direito das Sucessões)",
  subtitle:
    "Guia detalhado para prova com consulta ao Vade Mecum: meação × herança, concorrência sucessória, colação, sonegados, partilha, sobrepartilha, anulação e rito do CPC.",
  estimatedMinutes: 50,
  pdfThemeId: "sucessoes-partilha",
  intro:
    "Como sua prova de Partilha de Bens permite consulta ao Vade Mecum, o segredo para gabaritar não é decorar os artigos palavra por palavra, mas (1) dominar a ordem lógica do cálculo sucessório — separando meação de herança — e (2) saber exatamente em qual artigo do Código Civil (arts. 1.784 a 2.027) e do CPC/2015 (arts. 610 a 673) fundamentar cada resposta!",
  sections: [
    {
      id: "suc-fundamentos",
      number: "1.1",
      title: "Fundamentos Essenciais: Saisine, Meação × Herança e Legítima",
      summary:
        "O passo zero de toda questão de partilha: antes de dividir a herança, retire a meação e verifique se há testamento!",
      paragraphs: [
        "Aberta a sucessão com o falecimento, a herança transmite-se, desde logo, aos herdeiros legítimos e testamentários (Princípio da Saisine — Art. 1.784 do Código Civil). Até a conclusão da partilha, a herança é tratada como um TODO UNITÁRIO e INDIVISÍVEL, regulado pelas normas do condomínio (Art. 1.791 CC), sendo considerada bem imóvel para efeitos legais (Art. 80, II CC).",
        "O ERRO MAIS COMUM EM PROVA DE PARTILHA é misturar MEAÇÃO com HERANÇA. Meação é instituto de Direito de Família (decorre do regime de bens do casamento ou união estável): é a metade dos bens comuns que JÁ PERTENCE ao cônjuge ou companheiro sobrevivente — portanto, a meação NÃO entra na herança e NÃO paga ITCMD! Somente a outra metade dos bens comuns + os bens particulares do falecido compõem a HERANÇA (monte partível).",
        "Outro pilar indispensável é a divisão entre LEGÍTIMA (50% da herança) e PARTE DISPONÍVEL (50% da herança) quando existem HERDEIROS NECESSÁRIOS (Art. 1.845 CC: descendentes, ascendentes e cônjuge — e o companheiro, por equiparação do STF). Havendo herdeiros necessários, o testador só pode dispor livremente de metade da herança (Art. 1.789 e Art. 1.846 CC). Colaterais (irmãos, sobrinhos, tios, primos) são herdeiros FACULTATIVOS (Art. 1.850 CC) e podem ser integralmente excluídos por testamento.",
      ],
      articles: [
        "Art. 1.784 CC (Saisine)",
        "Art. 1.789 CC (Limite do testamento)",
        "Art. 1.791 CC (Indivisibilidade até a partilha)",
        "Art. 1.792 CC (Forças da herança)",
        "Art. 1.845 e 1.846 CC (Herdeiros necessários e legítima)",
        "Art. 1.847 CC (Cálculo da legítima)",
      ],
      callout: {
        variant: "formula",
        title: "Roteiro de 4 Passos para Resolver Qualquer Questão de Partilha",
        body: "1º Separe BENS COMUNS de BENS PARTICULARES conforme o regime de bens → 2º Retire a MEAÇÃO do cônjuge/companheiro (metade dos comuns, quando houver) → 3º Abata as DÍVIDAS do falecido (Art. 1.997 CC) para achar o MONTE PARTÍVEL (Herança líquida) → 4º Divida a herança pela Ordem de Vocação Hereditária (Art. 1.829 CC), observando eventual testamento (máx. 50% se houver herdeiros necessários) e colações!",
      },
    },
    {
      id: "suc-concorrencia",
      number: "1.2",
      title: "Ordem de Vocação Hereditária e Concorrência na Partilha (Art. 1.829 CC)",
      summary:
        "A tabela de ouro da prova: quando o cônjuge/companheiro concorre com descendentes, como funciona a reserva de 1/4 e a concorrência com ascendentes.",
      paragraphs: [
        "O Art. 1.829 do Código Civil fixa a ordem da sucessão legítima: I — Descendentes, em concorrência com o cônjuge (salvo nos regimes excluídos pela lei); II — Ascendentes, em concorrência com o cônjuge (em QUALQUER regime de bens!); III — Cônjuge sobrevivente (100%, em qualquer regime); IV — Colaterais até o 4º grau (irmãos, sobrinhos, tios, primos — Art. 1.839 CC).",
        "Atenção máxima à UNIÃO ESTÁVEL: O STF declarou inconstitucional o Art. 1.790 do Código Civil (Temas 498 e 809 de Repercussão Geral — RE 878.694 e RE 646.721), decidindo que é inconstitucional a distinção de regimes sucessórios entre cônjuges e companheiros. Logo, aplica-se ao companheiro exatamente a regra do Art. 1.829 CC!",
        "Na concorrência com DESCENDENTES (Art. 1.829, I), a regra de cálculo do quinhão do cônjuge está no Art. 1.832 CC: em regra, o cônjuge recebe quinhão IGUAL ao dos filhos que sucederem por cabeça. Porém, se o cônjuge for ASCENDENTE dos herdeiros com quem concorrer (ou seja, filhos COMUNS do casal), sua quota NÃO PODE SER INFERIOR À QUARTA PARTE (1/4 = 25%) da herança! Na prática, a reserva de 1/4 só faz diferença quando há 4 ou mais filhos comuns (pois com 1, 2 ou 3 filhos comuns, a divisão igualitária já dá 1/2, 1/3 ou 1/4!). Se os filhos forem EXCLUSIVOS do falecido (ou houver filiação híbrida — Enunciado 527 CJF), NÃO há reserva de 1/4: divide-se igualmente por cabeça.",
        "Na concorrência com ASCENDENTES (Arts. 1.836 e 1.837 CC), o regime de bens NÃO importa! A divisão é fixa: (a) se concorrer com ascendentes de 1º grau (pai E mãe vivos) → cônjuge fica com 1/3 (e pai com 1/3, mãe com 1/3); (b) se concorrer com APENAS UM ascendente de 1º grau (só pai ou só mãe) OU com ascendentes de grau maior (avós, bisavós, não importa quantos sejam!) → cônjuge fica com 1/2 (50%), e a outra metade vai aos ascendentes (na classe de avós, divide-se metade para a linha paterna e metade para a linha materna — Art. 1.836, §2º).",
      ],
      articles: [
        "Art. 1.829 CC (Ordem de vocação)",
        "Art. 1.830 CC (Requisitos do cônjuge — separação de fato)",
        "Art. 1.831 CC (Direito Real de Habitação)",
        "Art. 1.832 CC (Quinhão e reserva de 1/4)",
        "Arts. 1.836–1.838 CC (Ascendentes e cônjuge sozinho)",
        "Arts. 1.851–1.856 CC (Direito de representação)",
        "STF Temas 498 e 809 (Companheiro = Cônjuge)",
      ],
      table: {
        caption: "Tabela de Ouro: Cônjuge/Companheiro Concorrendo com Descendentes (Art. 1.829, I CC)",
        headers: ["Regime de Bens", "Tem Meação?", "Concorre como Herdeiro?"],
        rows: [
          [
            "Comunhão Parcial (regime legal)",
            "SIM — 50% dos bens COMUNS",
            "SIM — concorre APENAS nos BENS PARTICULARES do falecido (STJ REsp 1.368.123 / Tema 809 STJ). Nos comuns já é meeiro!",
          ],
          [
            "Comunhão Universal",
            "SIM — 50% de TODOS os bens",
            "NÃO concorre na herança (os 50% do falecido vão 100% aos descendentes).",
          ],
          [
            "Separação Obrigatória / Legal (Art. 1.641 CC)",
            "Em regra NÃO (salvo prova de esforço comum — Súmula 377 STF)",
            "NÃO concorre na herança com descendentes.",
          ],
          [
            "Separação Convencional / Total (pacto antenupcial)",
            "NÃO (não há bens comuns)",
            "SIM — concorre com os descendentes em TODOS os bens particulares do falecido! (Jurisprudência consolidada do STJ).",
          ],
          [
            "Participação Final nos Aquestos",
            "SIM — 50% dos aquestos apurados",
            "SIM — concorre nos bens particulares do falecido.",
          ],
        ],
      },
      callout: {
        variant: "tip",
        title: "Não esqueça na prova: Direito Real de Habitação (Art. 1.831 CC)",
        body: "Qualquer que seja o regime de bens (mesmo na separação obrigatória ou comunhão universal!), ao cônjuge/companheiro sobrevivente é assegurado o DIREITO REAL DE HABITAÇÃO vitalício e gratuito sobre o imóvel destinado à residência da família, desde que seja o único daquela natureza a inventariar — sem prejuízo de sua participação na herança!",
        articles: ["Art. 1.831 CC"],
      },
    },
    {
      id: "suc-sonegados-dividas-colacao",
      number: "1.3",
      title: "Sonegados, Pagamento de Dívidas e Colação (Arts. 1.992 a 2.012 CC)",
      summary:
        "Os três grandes incidentes que alteram o monte partível antes da divisão final dos bens.",
      paragraphs: [
        "Antes de traçar o esboço final da partilha, a lei prevê mecanismos essenciais para garantir a integridade do patrimônio e a igualdade entre os herdeiros necessários: Sonegados, Pagamento de Dívidas e Colação.",
      ],
      bulletPoints: [
        {
          label: "Sonegados (Arts. 1.992 a 1.996 CC)",
          text: "Ocorre quando o herdeiro ou inventariante OCULTA DOLOSAMENTE bens da herança em seu poder (ou deixa de trazer bens à colação). Penalidade severa: o herdeiro PERDE o direito que lhe cabia sobre o bem sonegado (Art. 1.992 CC); se for o inventariante, além disso, será REMOVIDO da inventariança (Art. 1.993 CC). Atenção: só se pode arguir sonegação contra o inventariante DEPOIS de encerrada a descrição dos bens com declaração de inexistência de outros bens (Art. 1.996 CC). A ação de sonegados exige prova de DOLO (má-fé) e reverte em benefício de todos os demais herdeiros.",
        },
        {
          label: "Pagamento das Dívidas (Arts. 1.997 a 2.001 CC)",
          text: "A herança responde pelo pagamento das dívidas do falecido — mas feita a partilha, cada herdeiro responde apenas NA PROPORÇÃO da parte que lhe coube na herança (Art. 1.997 CC) e sempre dentro das forças da herança (intra vires hereditatis — Art. 1.792 CC). Antes da partilha, credores podem requerer ao juiz a habilitação do crédito e a reserva de bens (Art. 1.997, §1º CC e Art. 642 CPC). Despesas funerárias saem do monte da herança (Art. 1.998 CC).",
        },
        {
          label: "Colação (Arts. 2.002 a 2.012 CC e Arts. 639–641 CPC)",
          text: "Os DESCENDENTES que concorrerem à sucessão do ascendente comum são obrigados, para IGUALAR AS LEGÍTIMAS, a declarar o valor das doações recebidas em vida do falecido (adiantamento de legítima — Art. 544 e Art. 2.002 CC). A colação NÃO aumenta a metade disponível do falecido (Art. 2.002, par. único CC)! Atenção à dispensa: o doador pode dispensar a colação no próprio ato da doação ou em testamento, determinando que o bem saia da sua PARTE DISPONÍVEL (Arts. 2.005 e 2.006 CC). Gastos ordinários de criação, educação e vestuário de filho menor não vão à colação (Art. 2.010 CC).",
        },
        {
          label: "Pegadinha Clássica de Consulta: Valor da Colação (Art. 2.004 CC × Art. 639, p.ú. CPC)",
          text: "O Art. 2.004 do CC diz que o valor de colação será aquele certo ou estimativo atribuído no ato da LIBERALIDADE (data da doação). Porém, o CPC/2015 (lei posterior — Art. 639, parágrafo único) prevê que os bens doados serão conferidos pelo valor que tiverem AO TEMPO DA ABERTURA DA SUCESSÃO (data do óbito)! O STJ pacificou que, se o bem ainda está no patrimônio do donatário, aplica-se o CPC/2015 (valor na abertura da sucessão) para preservar a igualdade real — vale citar AMBOS os artigos na prova!",
        },
      ],
      articles: [
        "Arts. 1.992–1.996 CC (Sonegados)",
        "Arts. 1.997–2.001 CC (Dívidas)",
        "Arts. 2.002–2.012 CC (Colação)",
        "Art. 544 CC (Adiantamento de legítima)",
        "Arts. 639–642 CPC (Colação e Dívidas no CPC)",
      ],
      callout: {
        variant: "warning",
        title: "Ponto Certo de Prova: Colação aumenta a Parte Disponível?",
        body: "NÃO! Marque com destaque o Art. 2.002, parágrafo único do CC: 'A colação tem por fim igualar, na proporção estabelecida neste Código, as legítimas dos descendentes e do cônjuge sobrevivente, NÃO AUMENTANDO A METADE DISPONÍVEL'.",
        articles: ["Art. 2.002, par. único CC"],
      },
    },
    {
      id: "suc-partilha-regras",
      number: "1.4",
      title: "Da Partilha Propriamente Dita e Sobrepartilha (Arts. 2.013 a 2.022 CC)",
      summary:
        "Direito de exigir partilha, partilha amigável × judicial, igualdade, partilha em vida, bem indivisível e sobrepartilha.",
      paragraphs: [
        "A partilha é o ato jurídico que põe fim ao estado de indivisão (condomínio hereditário), individualizando e atribuindo a cada herdeiro e ao meeiro os bens concretos que compõem seu quinhão. O Art. 2.013 do CC garante que o herdeiro pode SEMPRE requerer a partilha, ainda que o testador o proíba — o mesmo direito cabe aos seus cessionários e credores.",
        "Regras essenciais que você deve ter marcadas no Vade Mecum para fundamentar qualquer questão discursiva ou objetiva sobre partilha:",
      ],
      bulletPoints: [
        {
          label: "Partilha Amigável vs. Judicial (Arts. 2.015 e 2.016 CC)",
          text: "Se todos os herdeiros forem capazes e concordes, podem fazer PARTILHA AMIGÁVEL por escritura pública, termo nos autos do inventário ou escrito particular homologado pelo juiz (Art. 2.015 CC). Havendo divergência entre herdeiros ou interesse de incapaz (ressalvada a nova via extrajudicial consensual da Res. CNJ 571/2024!), a partilha será JUDICIAL (Art. 2.016 CC).",
        },
        {
          label: "Princípios da Partilha (Art. 2.017 CC e Art. 648 CPC)",
          text: "No partilhar os bens, observar-se-á, quanto ao seu valor, natureza e qualidade, a MAIOR IGUALDADE POSSÍVEL (Art. 2.017 CC). O Art. 648 do CPC acrescenta duas regras práticas preciosas: (I) máxima igualdade quanto ao valor, natureza e qualidade; (II) prevenção de litígios futuros; e (III) máxima comodidade dos coerdeiros, do cônjuge ou do companheiro.",
        },
        {
          label: "Partilha em Vida (Art. 2.018 CC)",
          text: "É válida a partilha feita por ascendente, por ato entre vivos (doação) ou de última vontade (testamento), CONTANTO QUE NÃO PREJUDIQUE A LEGÍTIMA dos herdeiros necessários. (Cuidado: não confundir com 'pacto sucessório / pacta corvina' do Art. 426 CC, que é proibido!).",
        },
        {
          label: "Bens Insuscetíveis de Divisão Cômoda (Art. 2.019 CC)",
          text: "Se o bem não comportar divisão cômoda e não couber no quinhão de um só herdeiro (ou na meação), será vendido judicialmente (hasta pública), partilhando-se o valor apurado — SALVO se um ou mais herdeiros requererem a ADJUDICAÇÃO, repondo aos outros, em dinheiro, a diferença (torna), após avaliação atualizada (§§ 1º e 2º).",
        },
        {
          label: "Frutos e Despesas (Art. 2.020 CC)",
          text: "Os herdeiros na posse de bens da herança devem trazer ao acervo os frutos que perceberam desde a abertura da sucessão, tendo direito ao reembolso das despesas necessárias e úteis, e respondendo pelo dano a que deram causa por dolo ou culpa.",
        },
        {
          label: "Sobrepartilha (Arts. 2.021 e 2.022 CC e Art. 669 CPC)",
          text: "É uma nova partilha complementar (não anula a anterior!) para bens que ficaram de fora da partilha original. Cabível para: (I) bens SONEGADOS; (II) bens descobertos APÓS a partilha; (III) bens LITIGIOSOS ou de liquidação difícil ou morosa; (IV) bens situados em lugar REMOTO da sede do juízo (Art. 669 CPC). Pode ser feita extrajudicialmente em cartório mesmo que a partilha original tenha sido judicial!",
        },
      ],
      articles: [
        "Art. 2.013 CC (Direito de pedir partilha)",
        "Art. 2.015 e 2.016 CC (Amigável × Judicial)",
        "Art. 2.017 CC e Art. 648 CPC (Igualdade e comodidade)",
        "Art. 2.018 CC (Partilha em vida)",
        "Art. 2.019 CC (Bem indivisível / Adjudicação)",
        "Art. 2.020 CC (Frutos)",
        "Arts. 2.021–2.022 CC e Art. 669 CPC (Sobrepartilha)",
      ],
    },
    {
      id: "suc-garantia-anulacao",
      number: "1.5",
      title: "Garantia dos Quinhões, Anulação e Rescisão da Partilha (Arts. 2.023–2.027 CC e Arts. 657–658 CPC)",
      summary:
        "Efeitos declaratórios da partilha, evicção entre coerdeiros e o prazo decadencial de 1 ano para anular partilha amigável.",
      paragraphs: [
        "Julgada a partilha, fica o direito de cada um dos herdeiros circunscrito aos bens do seu quinhão (Art. 2.023 CC). Como todos os coerdeiros são mutuamente garantes da igualdade da divisão, o Art. 2.024 CC estabelece que os coerdeiros são RECIPROCAMENTE OBRIGADOS A INDENIZAR-SE no caso de EVICÇÃO dos bens aquinhoados (salvo convenção em contrário, ou se a evicção ocorrer por culpa do próprio evicto ou fato posterior à partilha — Art. 2.025 CC). A indenização é rateada na proporção das quotas hereditárias (Art. 2.026 CC).",
        "Quanto à invalidação da partilha, é FUNDAMENTAL distinguir se a partilha foi AMIGÁVEL ou JULGADA POR SENTENÇA (judicial), pois o remédio processual e o prazo mudam radicalmente!",
      ],
      table: {
        caption: "Anulação vs. Rescisão da Partilha (Art. 2.027 CC + Arts. 657 e 658 CPC)",
        headers: ["Critério", "Partilha Amigável (Art. 2.027 CC / Art. 657 CPC)", "Partilha Julgada por Sentença (Art. 658 CPC)"],
        rows: [
          [
            "Ação Cabível",
            "Ação ANULATÓRIA (anulação de negócio jurídico)",
            "Ação RESCISÓRIA",
          ],
          [
            "Hipóteses Legais",
            "Vícios e defeitos dos negócios jurídicos: dolo, coação, erro essencial ou intervenção de incapaz (Art. 657 CPC)",
            "I — Nos casos do Art. 657; II — Se feita com preterição de formalidades legais; III — Se preteriu herdeiro ou incluiu quem não o seja",
          ],
          [
            "Prazo Decadencial",
            "1 ANO! (Art. 2.027, par. único CC e Art. 657, par. único CPC — termo inicial: cessação da coação, dia do ato no erro/dolo, ou cessação da incapacidade)",
            "2 ANOS contados do trânsito em julgado da última decisão proferida no processo (Art. 975 CPC)",
          ],
        ],
      },
      articles: [
        "Arts. 2.023–2.026 CC (Garantia e Evicção)",
        "Art. 2.027 e par. único CC (Anulação em 1 ano)",
        "Art. 657 CPC (Anulação da partilha amigável)",
        "Art. 658 CPC (Rescisão da partilha judicial)",
      ],
      callout: {
        variant: "warning",
        title: "Cuidado com o Prazo de 1 Ano!",
        body: "Na regra geral dos negócios jurídicos (Art. 178 CC), o prazo de anulação por dolo, erro ou coação é de 4 anos. MAS NA PARTILHA AMIGÁVEL existe regra especialíssima no Art. 2.027, parágrafo único do CC e Art. 657, parágrafo único do CPC: o prazo decadencial é de apenas 1 ANO!",
      },
    },
    {
      id: "suc-cpc-rito",
      number: "1.6",
      title: "Procedimento do Inventário e Partilha no CPC/2015 e Via Extrajudicial",
      summary:
        "Prazos, modalidades de inventário/arrolamento, formal de partilha e a grande atualização da Resolução CNJ 571/2024.",
      paragraphs: [
        "O CPC/2015 disciplina o inventário e a partilha nos Arts. 610 a 673. O processo deve ser instaurado dentro de 2 MESES a contar da abertura da sucessão, ultimando-se nos 12 meses subsequentes (Art. 611 CPC — prazos impróprios, mas o atraso na abertura pode gerar multa no ITCMD estadual, conforme Súmula 542 STF).",
        "O rito varia conforme o consenso, a capacidade das partes e o valor do monte: (1) INVENTÁRIO EXTRAJUDICIAL (Art. 610, §1º CPC + Res. CNJ 35/2007 atualizada pela Res. CNJ 571/2024): realizado em Tabelionato de Notas por escritura pública, com assistência obrigatória de advogado, desde que haja CONSENSO entre os interessados. ATUALIZAÇÃO DE OURO (Res. CNJ 571/2024): hoje é possível inventário extrajudicial MESMO COM MENORES OU INCAPAZES, desde que o pagamento do seu quinhão ocorra em parte ideal em cada um dos bens inventariados e haja manifestação favorável do Ministério Público! Também se admite com testamento, desde que expressamente autorizado pelo juiz no registro do testamento (ou se o testamento estiver caduco/revogado).",
        "(2) ARROLAMENTO SUMÁRIO (Art. 659 CPC): via judicial simplificada e célere quando todos os herdeiros são capazes e celebram partilha amigável, independentemente do valor dos bens. O juiz homologa de plano a partilha sem discutir previamente o ITCMD (o Fisco é intimado apenas após o trânsito em julgado — Art. 659, §2º CPC e Tema 1.074 STJ!).",
        "(3) ARROLAMENTO COMUM (Art. 664 CPC): quando o valor total dos bens do espólio for igual ou inferior a 1.000 salários mínimos, ainda que haja incapazes (com intervenção do MP).",
        "(4) INVENTÁRIO JUDICIAL TRADICIONAL (Art. 610 e ss.): obrigatório quando há litígio entre herdeiros, ou incapaz fora das regras da Res. CNJ 571/2024. Encerra-se com a sentença de partilha (Art. 654 CPC) e expedição do FORMAL DE PARTILHA (Art. 655 CPC — título hábil para registrar os imóveis no Cartório de Registro de Imóveis).",
      ],
      articles: [
        "Art. 610 CPC (Judicial × Extrajudicial)",
        "Art. 611 CPC (Prazo: 2 meses / 12 meses)",
        "Art. 647–655 CPC (Partilha judicial e Formal de Partilha)",
        "Art. 659 CPC (Arrolamento Sumário)",
        "Art. 664 CPC (Arrolamento Comum — até 1.000 SM)",
        "Resolução CNJ nº 35/2007 e nº 571/2024",
      ],
    },
  ],
  cases: [
    {
      id: "caso-suc-1",
      title: "Caso Prático 1 — Comunhão Parcial com Bens Comuns + Bens Particulares",
      subtitle: "Aplicação direta da tese do STJ (Art. 1.829, I CC): meação nos comuns, herança nos particulares",
      category: "Cálculo de Partilha",
      organ: "Art. 1.829, I + Art. 1.832 CC",
      facts:
        "Carlos era casado com Marina sob o regime da COMUNHÃO PARCIAL DE BENS. Carlos faleceu sem deixar testamento e sem dívidas, deixando: (a) um apartamento adquirido onerosamente durante o casamento avaliado em R$ 600.000 (bem comum); (b) uma casa recebida por herança de seu pai antes do óbito avaliada em R$ 300.000 (bem particular). Sobreviveram sua esposa Marina e 2 filhos comuns (Pedro e Lucas).",
      legalIssue:
        "Quanto recebe Marina e quanto recebe cada filho na partilha final?",
      decision:
        "PASSO 1 — BEM COMUM (R$ 600.000): Marina retira primeiro sua MEAÇÃO de 50% = R$ 300.000 (não é herança!). Os outros 50% (R$ 300.000) formam a herança dos bens comuns. Como na Comunhão Parcial o cônjuge NÃO concorre nos bens comuns (já é meeiro), esses R$ 300.000 vão 100% aos filhos: R$ 150.000 para Pedro e R$ 150.000 para Lucas.\nPASSO 2 — BEM PARTICULAR (R$ 300.000): Não há meação. Marina CONCORRE como herdeira com os 2 filhos comuns (3 cotas iguais — Art. 1.832 CC: 1/3 é maior que 1/4, logo não precisa acionar a reserva). Cada um recebe R$ 100.000 (Marina R$ 100.000; Pedro R$ 100.000; Lucas R$ 100.000).\nRESULTADO FINAL: Marina = R$ 400.000 (R$ 300 mil meação + R$ 100 mil herança) | Pedro = R$ 250.000 | Lucas = R$ 250.000.",
      examTakeaway:
        "Nunca soma tudo num bolo só na Comunhão Parcial! Sempre faça duas colunas separadas: Coluna A (Bens Comuns → 50% meação + 50% só para os filhos) e Coluna B (Bens Particulares → divide entre cônjuge e filhos).",
      articles: ["Art. 1.829, I CC", "Art. 1.832 CC", "REsp 1.368.123/STJ"],
    },
    {
      id: "caso-suc-2",
      title: "Caso Prático 2 — A Reserva da Quarta Parte (Art. 1.832 CC)",
      subtitle: "Quando existem 4 ou mais filhos COMUNS concorrendo com o cônjuge",
      category: "Reserva de 1/4",
      organ: "Art. 1.829, I + Art. 1.832 CC",
      facts:
        "Roberto era casado com Cláudia sob o regime da SEPARAÇÃO CONVENCIONAL (pacto antenupcial). Roberto faleceu deixando patrimônio particular líquido de R$ 1.200.000, sem testamento. Deixou Cláudia e 4 filhos COMUNS do casal.",
      legalIssue:
        "Cláudia concorre na separação convencional? E qual o valor exato do seu quinhão havendo 4 filhos comuns?",
      decision:
        "PASSO 1 — CONCORRÊNCIA: Na Separação Convencional, não há meação, mas o cônjuge CONCORRE com os descendentes em todos os bens (Art. 1.829, I CC — jurisprudência pacífica do STJ).\nPASSO 2 — RESERVA DE 1/4 (Art. 1.832 CC): Se dividíssemos igualmente por 5 pessoas (Cláudia + 4 filhos), cada um ficaria com 20% (1/5), o que é MENOR que 1/4 (25%)! Como Cláudia é ascendente de TODOS os 4 filhos (filhos comuns), a lei garante a ela a reserva mínima de 1/4 = R$ 300.000.\nPASSO 3 — SALDO DOS FILHOS: Os 3/4 restantes (R$ 900.000) são divididos igualmente entre os 4 filhos: R$ 225.000 para cada filho.\nRESULTADO FINAL: Cláudia = R$ 300.000 (25%) | Cada um dos 4 filhos = R$ 225.000 (18,75%).",
      examTakeaway:
        "Gravou o gatilho? 4 ou mais filhos COMUNS → aciona automaticamente o Art. 1.832 CC (cônjuge leva 25% e os filhos dividem os 75% restantes)!",
      articles: ["Art. 1.829, I CC", "Art. 1.832 CC"],
    },
    {
      id: "caso-suc-3",
      title: "Caso Prático 3 — Filiação Híbrida (Filhos Comuns + Filhos Exclusivos)",
      subtitle: "Por que a reserva de 1/4 NÃO se aplica na filiação híbrida",
      category: "Pegadinha de Prova",
      organ: "Art. 1.832 CC + Enunciado 527 CJF",
      facts:
        "Mesmo patrimônio de R$ 1.000.000 em SEPARAÇÃO CONVENCIONAL. O falecido deixou a esposa Júlia e 4 filhos: 2 filhos comuns com Júlia e 2 filhos exclusivos de um casamento anterior do falecido.",
      legalIssue:
        "Júlia tem direito à reserva da quarta parte (25%) sobre o milhão?",
      decision:
        "NÃO! De acordo com o Enunciado 527 da V Jornada de Direito Civil (CJF) e a doutrina/jurisprudência majoritária, havendo filiação híbrida (concorrência simultânea com filhos comuns e exclusivos), NÃO se aplica a reserva de 1/4 do Art. 1.832 CC (pois o cônjuge não é ascendente de todos os herdeiros com quem concorre e os filhos não podem ter quinhões desiguais — Art. 227, §6º CF/88).\nDIVISÃO POR CABEÇA: R$ 1.000.000 ÷ 5 pessoas (Júlia + 4 filhos) = R$ 200.000 (20%) para cada um!",
      examTakeaway:
        "Filiação exclusiva ou filiação híbrida → SEM reserva de 1/4! Sempre divide igualmente por cabeça entre o cônjuge e todos os filhos.",
      articles: ["Art. 1.832 CC", "Art. 227, §6º CF/88", "Enunciado 527 CJF"],
    },
    {
      id: "caso-suc-4",
      title: "Caso Prático 4 — União Estável e Concorrência com Ascendentes",
      subtitle: "Equiparação STF (Temas 498/809) + Regra fixa do Art. 1.837 CC",
      category: "União Estável + Ascendentes",
      organ: "STF RE 878.694 + Arts. 1.836 e 1.837 CC",
      facts:
        "Beatriz vivia em união estável com Thiago (sem contrato escrito → aplica-se comunhão parcial, Art. 1.725 CC). Thiago faleceu sem descendentes e sem testamento, deixando: (a) R$ 400.000 em bens comuns adquiridos na união; (b) R$ 200.000 em bem particular anterior à união. Sobreviveram Beatriz, o pai de Thiago (Sr. José) e a mãe de Thiago (Sra. Ana).",
      legalIssue:
        "Beatriz recebe meação e ainda herda? O regime de bens afeta a concorrência com os pais de Thiago?",
      decision:
        "PASSO 1 — UNIÃO ESTÁVEL: Pelos Temas 498 e 809 do STF (inconstitucionalidade do Art. 1.790 CC), Beatriz tem os mesmos direitos sucessórios do cônjuge (Art. 1.829 CC).\nPASSO 2 — MEAÇÃO: Nos bens comuns (R$ 400.000), Beatriz retira 50% de meação = R$ 200.000.\nPASSO 3 — MONTE PARTÍVEL (HERANÇA): Restam R$ 200.000 (meação do falecido nos comuns) + R$ 200.000 (bem particular) = R$ 400.000.\nPASSO 4 — CONCORRÊNCIA COM ASCENDENTES (Art. 1.837 CC): Com ascendentes, o cônjuge/companheiro concorre sobre TODA A HERANÇA, independentemente do regime de bens! Como pai E mãe (ambos de 1º grau) estão vivos, Beatriz fica com 1/3, Sr. José com 1/3 e Sra. Ana com 1/3 de R$ 400.000 (= R$ 133.333,33 cada).\n(Obs.: Se apenas a mãe estivesse viva, ou se concorresse apenas com avós, Beatriz receberia 1/2 = R$ 200.000!).",
      examTakeaway:
        "Não caia na pegadinha! A restrição de regime de bens do Art. 1.829, I só vale com DESCENDENTES. Com ASCENDENTES (Art. 1.829, II e Art. 1.837), o cônjuge/companheiro concorre sobre TODA a herança em qualquer regime: 1/3 se pai+mãe vivos, ou 1/2 se só um genitor ou avós!",
      articles: ["Art. 1.829, II CC", "Arts. 1.836 e 1.837 CC", "STF Temas 498 e 809"],
    },
    {
      id: "caso-suc-5",
      title: "Caso Prático 5 — Colação de Doação em Vida + Descoberta Posterior (Sobrepartilha)",
      subtitle: "Como calcular a colação sem aumentar a disponível e o que fazer com bem descoberto após o trânsito em julgado",
      category: "Colação + Sobrepartilha",
      organ: "Arts. 2.002, 2.004, 2.022 CC + Arts. 639 e 669 CPC",
      facts:
        "Antônio (viúvo) tinha 2 filhos, Bruno e Sofia. Em vida, doou a Bruno um terreno avaliado hoje (data do óbito) em R$ 200.000, SEM cláusula de dispensa de colação. Ao falecer sem testamento, deixou R$ 400.000 em contas bancárias. Um ano após encerrada a partilha, Sofia descobriu uma sala comercial de R$ 150.000 em nome de Antônio que ninguém conhecia.",
      legalIssue:
        "(1) Como dividir os R$ 400.000 considerando a doação feita a Bruno? (2) É preciso anular a partilha anterior por causa da sala comercial descoberta depois?",
      decision:
        "PARTE 1 — COLAÇÃO (Arts. 2.002 e 544 CC + Art. 639 CPC): Como não houve dispensa expressa de colação, o terreno de R$ 200.000 é adiantamento de legítima e deve ser colacionado pelo valor na data da abertura da sucessão (Art. 639, p.ú. CPC). Soma-se idealmente ao monte: R$ 400.000 (contas) + R$ 200.000 (colação) = R$ 600.000 de massa de cálculo → cada filho tem direito a R$ 300.000. Como Bruno já recebeu R$ 200.000 em vida, recebe agora apenas R$ 100.000 das contas; Sofia recebe R$ 300.000 das contas (ficando ambos igualados com R$ 300.000!).\nPARTE 2 — SOBREPARTILHA (Art. 2.022 CC e Art. 669, II CPC): NÃO se anula a partilha anterior! Bens descobertos após a partilha ficam sujeitos à SOBREPARTILHA, na qual a sala de R$ 150.000 será dividida igualmente (R$ 75.000 para cada filho), podendo inclusive ser feita por escritura pública em cartório.",
      examTakeaway:
        "Fórmula da Colação: (Monte existente + Valor colacionado) ÷ nº de herdeiros = quinhão ideal; depois desconta do donatário o que ele já recebeu! E bem descoberto depois = SOBREPARTILHA (Art. 2.022 CC / Art. 669 CPC), nunca anulação!",
      articles: [
        "Art. 544 CC",
        "Arts. 2.002 e 2.004 CC",
        "Art. 639, par. único CPC",
        "Art. 2.022 CC e Art. 669 CPC",
      ],
    },
  ],
  quickReview: {
    title: "Checklist de Ouro na Hora da Prova com Consulta",
    points: [
      "PASSO ZERO: Meação ≠ Herança! Na comunhão parcial, meação é 50% dos bens comuns; concorrência (Art. 1.829, I) incide APENAS nos bens particulares.",
      "RESERVA DE 1/4 (Art. 1.832 CC): Só vale se o cônjuge/companheiro concorrer exclusivamente com filhos COMUNS (na prática, faz diferença a partir de 4 filhos comuns). Filiação exclusiva ou híbrida = divisão igualitária por cabeça.",
      "ASCENDENTES (Art. 1.837 CC): Independe do regime de bens! Pai + mãe vivos → cônjuge leva 1/3. Só 1 genitor OU avós → cônjuge leva 1/2.",
      "UNIÃO ESTÁVEL: Sempre cite STF Temas 498 e 809 (RE 878.694 / RE 646.721) → Art. 1.790 CC é inconstitucional → aplica-se o Art. 1.829 CC.",
      "PARTILHA AMIGÁVEL anulável em 1 ANO (Art. 2.027, p.ú. CC / Art. 657 CPC). PARTILHA JUDICIAL = Ação Rescisória em 2 ANOS (Art. 658 e 975 CPC). Bem descoberto depois ou sonegado = SOBREPARTILHA (Art. 2.022 CC / Art. 669 CPC).",
      "INVENTÁRIO EXTRAJUDICIAL (Art. 610, §1º CPC + Res. CNJ 571/2024): Possível com consenso até com menores/incapazes (parte ideal em cada bem + parecer favorável do MP) e com testamento (com autorização judicial).",
    ],
  },
};
