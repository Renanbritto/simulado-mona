import type { QuizQuestion } from "@/types/study";

export const sucessoesQuestions: QuizQuestion[] = [
  {
    id: "suc-q1",
    subject: "sucessoes",
    topic: "partilha",
    topicLabel: "Concorrência & Regimes",
    difficulty: "Intermediária",
    statement:
      "João era casado com Helena pelo regime da COMUNHÃO PARCIAL DE BENS. Ao falecer sem testamento, deixou R$ 400.000 em bens comuns adquiridos durante o casamento e R$ 300.000 em bens particulares herdados de sua mãe. Sobreviveram Helena e 2 filhos comuns do casal. Qual será o valor total (meação + herança) recebido por Helena e por cada filho?",
    options: [
      "Helena recebe R$ 350.000 (50% de tudo); cada filho recebe R$ 175.000.",
      "Helena recebe R$ 300.000 (R$ 200.000 de meação nos bens comuns + R$ 100.000 de herança nos bens particulares); cada filho recebe R$ 200.000.",
      "Helena recebe apenas R$ 200.000 de meação, não concorrendo em nenhum bem com os filhos; cada filho recebe R$ 250.000.",
      "Helena recebe R$ 233.333,33 e cada filho recebe R$ 233.333,33, dividindo-se todo o patrimônio de R$ 700.000 por 3.",
    ],
    correctIndex: 1,
    explanation:
      "Na Comunhão Parcial (Art. 1.829, I CC + STJ REsp 1.368.123): (1) Bens comuns (R$ 400 mil): Helena retira 50% de MEAÇÃO (R$ 200 mil); os outros R$ 200 mil vão só aos 2 filhos (R$ 100 mil cada). (2) Bens particulares (R$ 300 mil): Helena concorre em igualdade com os 2 filhos (Art. 1.832 CC) → R$ 100 mil para cada um. Total: Helena = R$ 300 mil; cada filho = R$ 200 mil!",
    articles: ["Art. 1.829, I CC", "Art. 1.832 CC"],
    examTip: "Confira no Vade o Art. 1.829, I CC: na comunhão parcial, cônjuge é MEEIRO nos comuns e HERDEIRO nos particulares.",
  },
  {
    id: "suc-q2",
    subject: "sucessoes",
    topic: "partilha",
    topicLabel: "Reserva de 1/4",
    difficulty: "Intermediária",
    statement:
      "Marcelo era casado com Paula no regime da SEPARAÇÃO CONVENCIONAL DE BENS (estipulada por pacto antenupcial). Faleceu sem testamento deixando patrimônio líquido de R$ 800.000, sobrevivendo Paula e 4 filhos COMUNS do casal. De acordo com os Arts. 1.829, I e 1.832 do Código Civil, como se dará a partilha?",
    options: [
      "Paula não herda nada porque escolheu o regime da separação convencional; cada filho recebe R$ 200.000.",
      "Paula e os 4 filhos dividem igualmente por cabeça: R$ 160.000 (20%) para cada um.",
      "Paula tem direito à reserva mínima de 1/4 (R$ 200.000) por ser ascendente dos 4 filhos comuns; os 3/4 restantes (R$ 600.000) dividem-se igualmente entre os 4 filhos (R$ 150.000 cada).",
      "Paula recebe 50% de meação (R$ 400.000) e cada filho recebe R$ 100.000.",
    ],
    correctIndex: 2,
    explanation:
      "Na separação convencional, o cônjuge CONCORRE com os descendentes em todos os bens (Art. 1.829, I CC — o inciso só exclui a separação OBRIGATÓRIA!). Como Paula é mãe dos 4 filhos (filhos comuns), aplica-se a reserva da quarta parte do Art. 1.832 CC: ela recebe 1/4 (R$ 200.000) em vez de 1/5 (R$ 160.000), e os R$ 600.000 restantes ficam divididos em R$ 150.000 para cada filho.",
    articles: ["Art. 1.829, I CC", "Art. 1.832 CC"],
    examTip: "Atenção no Vade: Art. 1.829, I exclui separação OBRIGATÓRIA (não a convencional!). E Art. 1.832 garante 1/4 a partir de 4 filhos comuns.",
  },
  {
    id: "suc-q3",
    subject: "sucessoes",
    topic: "partilha",
    topicLabel: "Filiação Híbrida",
    difficulty: "Difícil",
    statement:
      "Suponha agora que Marcelo (casado com Paula em separação convencional, patrimônio de R$ 1.000.000) tenha deixado 4 filhos, sendo 2 filhos comuns com Paula e 2 filhos exclusivos de um casamento anterior (filiação híbrida). Segundo o entendimento doutrinário e jurisprudencial majoritário (Enunciado 527 CJF), qual será o quinhão de Paula?",
    options: [
      "R$ 250.000 (25%), aplicando-se integralmente a reserva de 1/4 do Art. 1.832 CC.",
      "R$ 200.000 (20%), afastando-se a reserva da quarta parte na filiação híbrida e realizando-se divisão igualitária por cabeça entre Paula e os 4 filhos.",
      "R$ 500.000 (50%), por se tratar de patrimônio particular em separação de bens.",
      "Zero, pois a existência de filhos exclusivos impede totalmente a concorrência do cônjuge.",
    ],
    correctIndex: 1,
    explanation:
      "Pelo Enunciado 527 do CJF, na concorrência entre cônjuge e filhos comuns + exclusivos (filiação híbrida), NÃO se aplica a reserva de 1/4 do Art. 1.832 CC, pois o cônjuge não é ascendente de todos os descendentes e a CF/88 proíbe discriminação entre filhos. Divide-se por cabeça: R$ 1.000.000 ÷ 5 = R$ 200.000 para cada um.",
    articles: ["Art. 1.832 CC", "Enunciado 527 CJF", "Art. 227, §6º CF/88"],
  },
  {
    id: "suc-q4",
    subject: "sucessoes",
    topic: "partilha",
    topicLabel: "Ascendentes & União Estável",
    difficulty: "Intermediária",
    statement:
      "Lucas vivia em união estável com Fernanda sob o regime da separação total de bens. Lucas faleceu sem descendentes e sem testamento, deixando R$ 600.000 de patrimônio líquido. Estão vivos Fernanda e a mãe de Lucas (seu pai já era falecido). Qual será a divisão da herança?",
    options: [
      "Fernanda não herda por causa do regime de separação total; a mãe recebe R$ 600.000.",
      "Fernanda recebe 1/3 (R$ 200.000) e a mãe de Lucas recebe 2/3 (R$ 400.000).",
      "Fernanda recebe 1/2 (R$ 300.000) e a mãe de Lucas recebe 1/2 (R$ 300.000), pois na concorrência com ascendentes o regime de bens não importa e há apenas um ascendente de 1º grau.",
      "Fernanda herda 100% (R$ 600.000), excluindo a mãe do falecido.",
    ],
    correctIndex: 2,
    explanation:
      "Pelo STF (Temas 498 e 809), a companheira tem os mesmos direitos do cônjuge (Art. 1.829 CC). Na concorrência com ascendentes (Art. 1.829, II e Art. 1.837 CC), o regime de bens NÃO importa! Concorrendo com apenas UM ascendente de 1º grau (só a mãe viva), cabe ao cônjuge/companheiro METADE (1/2 = R$ 300.000) da herança e a outra metade à mãe.",
    articles: ["Art. 1.829, II CC", "Art. 1.837 CC", "STF Temas 498 e 809"],
    examTip: "Leia o Art. 1.837 CC no Vade: pai + mãe vivos = 1/3; apenas UM ascendente de 1º grau (ou qualquer nº de avós) = 1/2!",
  },
  {
    id: "suc-q5",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Habitação",
    difficulty: "Básica",
    statement:
      "Sérgio era casado com Marta no regime da SEPARAÇÃO OBRIGATÓRIA DE BENS (casamento com mais de 70 anos, sem pacto diverso). O casal residia no único imóvel residencial de propriedade exclusiva de Sérgio. Após o falecimento de Sérgio, seus filhos do primeiro casamento exigem a venda imediata do imóvel ou o pagamento de aluguel por Marta. À luz do Código Civil, os filhos:",
    options: [
      "Têm razão, pois na separação obrigatória a viúva não possui direito sucessório nem direito de permanecer no imóvel.",
      "Não têm razão, pois o Art. 1.831 do CC assegura ao cônjuge sobrevivente, qualquer que seja o regime de bens, o direito real de habitação sobre o único imóvel residencial a inventariar.",
      "Têm direito de cobrar aluguel proporcional aos seus quinhões após 2 anos do falecimento.",
      "Só podem exigir a desocupação se Marta não possuir filhos comuns com Sérgio.",
    ],
    correctIndex: 1,
    explanation:
      "O Art. 1.831 do Código Civil é expresso: 'Ao cônjuge sobrevivente, QUALQUER QUE SEJA O REGIME DE BENS, será assegurado, sem prejuízo da participação que lhe caiba na herança, o direito real de habitação relativamente ao imóvel destinado à residência da família, desde que seja o único daquela natureza a inventariar.' É gratuito e vitalício!",
    articles: ["Art. 1.831 CC"],
  },
  {
    id: "suc-q6",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Colação",
    difficulty: "Intermediária",
    statement:
      "Sobre o instituto da Colação na partilha de bens (Arts. 2.002 a 2.012 do CC), assinale a alternativa CORRETA:",
    options: [
      "A colação tem por objetivo igualar as legítimas dos descendentes e, simultaneamente, aumentar a metade disponível para favorecer eventuais legatários.",
      "A dispensa da colação presume-se sempre que o ascendente doar imóvel de valor inferior a 20% de seu patrimônio.",
      "A colação visa igualar as legítimas, NÃO aumentando a metade disponível; a dispensa da colação exige declaração expressa do doador no testamento ou no próprio título de liberalidade, determinando que saia da parte disponível.",
      "Gastos ordinários feitos pelo ascendente com educação, alimentação e vestuário do descendente menor devem obrigatoriamente ser levados à colação.",
    ],
    correctIndex: 2,
    explanation:
      "Consulte no Vade: Art. 2.002, parágrafo único (não aumenta a metade disponível), Arts. 2.005 e 2.006 (dispensa expressa no título ou testamento, saindo da disponível) e Art. 2.010 (gastos ordinários com descendente menor NÃO vêm à colação).",
    articles: ["Art. 2.002, par. único CC", "Arts. 2.005, 2.006 e 2.010 CC"],
  },
  {
    id: "suc-q7",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Colação (CC × CPC)",
    difficulty: "Difícil",
    statement:
      "Em 2018, Renato doou a seu filho André um apartamento avaliado na época em R$ 300.000, sem dispensa de colação. Em 2026, Renato faleceu e o mesmo apartamento (ainda de propriedade de André) estava avaliado em R$ 550.000. Considerando o Art. 2.004 do CC, o Art. 639, parágrafo único do CPC/2015 e a jurisprudência atual do STJ, qual valor deve ser adotado para a colação?",
    options: [
      "R$ 300.000 sem qualquer atualização, por força exclusiva do Art. 2.004 do CC.",
      "R$ 550.000 (valor do bem ao tempo da abertura da sucessão), aplicando-se o Art. 639, parágrafo único do CPC/2015, lei posterior que preserva a efetiva igualdade das legítimas quando o bem permanece no patrimônio do donatário.",
      "A média aritmética entre os dois valores (R$ 425.000).",
      "Nenhum valor, pois doações feitas há mais de 5 anos prescrevem para fins de colação.",
    ],
    correctIndex: 1,
    explanation:
      "O Art. 639, parágrafo único do CPC/2015 (norma posterior ao Art. 2.004 do CC/2002) determinou que os bens doados sejam conferidos pelo valor que tiverem AO TEMPO DA ABERTURA DA SUCESSÃO. O STJ consolidou que, estando o bem ainda no patrimônio do donatário, prevalece o critério do CPC/2015 (R$ 550.000) para evitar enriquecimento injusto entre irmãos.",
    articles: ["Art. 639, par. único CPC", "Art. 2.004 CC"],
    examTip: "Marque a remissão no seu Vade! No Art. 2.004 CC, escreva apenas: 'v. Art. 639, p.ú. CPC'.",
  },
  {
    id: "suc-q8",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Sonegados",
    difficulty: "Básica",
    statement:
      "Durante o inventário de seu pai, Ricardo — que atua como inventariante e também é herdeiro — omite dolosamente na declaração de bens um imóvel de alto valor que estava sob sua posse, encerrando a descrição com a afirmação de inexistirem outros bens. Comprovada a sonegação, qual a consequência jurídica prevista nos Arts. 1.992 e 1.993 do Código Civil?",
    options: [
      "Apenas multa pecuniária de 10% sobre o valor do bem, mantendo-se seu quinhão intacto.",
      "Ricardo perde o direito que lhe cabia sobre o bem sonegado e, por ser inventariante, será também removido da inventariança.",
      "Ricardo é automaticamente declarado indigno de toda a herança, perdendo inclusive os bens já declarados.",
      "O bem sonegado é confiscado pela Fazenda Pública estadual a título de herança vacante.",
    ],
    correctIndex: 1,
    explanation:
      "Pelos Arts. 1.992 e 1.993 do CC, o herdeiro que sonega bens da herança PERDE O DIREITO que sobre eles lhe cabia (o bem é sobrepartilhado entre os demais herdeiros), e, se o sonegador for o próprio inventariante, será REMOVIDO da inventariança. Lembre também do Art. 1.996 CC: contra o inventariante, só se argui sonegação após encerrada a descrição dos bens!",
    articles: ["Arts. 1.992, 1.993 e 1.996 CC"],
  },
  {
    id: "suc-q9",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Anulação × Rescisão",
    difficulty: "Intermediária",
    statement:
      "Três irmãs capazes celebraram PARTILHA AMIGÁVEL por escritura pública homologada. Quinze meses após a assinatura do ato, uma delas descobre ter havido erro essencial na avaliação dos bens e pretende invalidar a partilha. Consultando o Art. 2.027 do CC e o Art. 657 do CPC, assinale a alternativa CORRETA:",
    options: [
      "A ação anulatória ainda está dentro do prazo, pois o Art. 178 do CC fixa prazo geral de 4 anos para vícios de consentimento.",
      "O direito de anular a partilha amigável já decaiu, pois o Art. 2.027, parágrafo único do CC e o Art. 657, parágrafo único do CPC fixam prazo especial de 1 ANO.",
      "Ela pode propor ação rescisória no prazo de 2 anos, pois a partilha amigável equivale a sentença de mérito transitada em julgado.",
      "A partilha amigável por escritura pública é absolutamente irrevogável e irrecorrível, não admitindo anulação em nenhum prazo.",
    ],
    correctIndex: 1,
    explanation:
      "Regra especialíssima que despenca em prova: o prazo decadencial para anular partilha amigável (dolo, coação, erro essencial ou intervenção de incapaz) é de apenas 1 ANO (Art. 2.027, par. único CC e Art. 657, par. único CPC) — e NÃO de 4 anos! Como já se passaram 15 meses, houve decadência.",
    articles: ["Art. 2.027, par. único CC", "Art. 657, par. único CPC"],
    examTip: "Partilha AMIGÁVEL = Anulatória em 1 ANO (Art. 2.027 CC / 657 CPC). Partilha JUDICIAL por sentença = Rescisória em 2 ANOS (Art. 658 e 975 CPC).",
  },
  {
    id: "suc-q10",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Sobrepartilha",
    difficulty: "Básica",
    statement:
      "Dois anos após o encerramento definitivo de um inventário judicial com partilha transitada em julgado, os herdeiros descobrem uma aplicação financeira antiga deixada pelo falecido no valor de R$ 180.000 que nenhum deles conhecia. Qual é a medida jurídica correta?",
    options: [
      "Ajuizar ação rescisória para anular toda a partilha anterior e refazer o inventário do zero.",
      "Requerer a SOBREPARTILHA do bem descoberto após a partilha, sem necessidade de anular ou desfazer a partilha já concluída.",
      "O valor pertence automaticamente ao Estado por decurso do prazo de 1 ano.",
      "Ajuizar ação de sonegados contra o antigo inventariante, mesmo sem prova de dolo.",
    ],
    correctIndex: 1,
    explanation:
      "Nos termos do Art. 2.022 do CC e do Art. 669, inciso II do CPC, ficam sujeitos à SOBREPARTILHA os bens descobertos após a partilha (assim como os sonegados, os litigiosos/liquidação difícil e os situados em lugar remoto). A partilha anterior permanece intacta!",
    articles: ["Art. 2.022 CC", "Art. 669, II CPC"],
  },
  {
    id: "suc-q11",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Bem Indivisível",
    difficulty: "Intermediária",
    statement:
      "Na partilha de bens entre três irmãos, o único patrimônio do espólio é uma casa residencial de R$ 600.000, insuscetível de divisão cômoda. Dois irmãos desejam vender a casa, mas o terceiro irmão (Rafael) manifesta interesse em ficar com o imóvel para si. Segundo o Art. 2.019 do Código Civil:",
    options: [
      "A casa deverá ser obrigatoriamente vendida em leilão judicial, não havendo direito de preferência ou adjudicação para qualquer herdeiro.",
      "Rafael pode requerer a adjudicação do imóvel para si, desde que reponha em dinheiro a diferença correspondente aos quinhões dos outros dois irmãos (R$ 400.000), mediante avaliação atualizada.",
      "O juiz é obrigado a manter os três irmãos em condomínio forçado por no mínimo 5 anos.",
      "O irmão mais velho tem preferência legal automática sem necessidade de reposição em dinheiro.",
    ],
    correctIndex: 1,
    explanation:
      "Pelo Art. 2.019, caput e §§ 1º e 2º do CC, os bens insuscetíveis de divisão cômoda serão vendidos judicialmente, SALVO se um ou mais herdeiros requererem a ADJUDICAÇÃO, repondo aos outros em dinheiro o que sobrar (torna), após avaliação atualizada.",
    articles: ["Art. 2.019, §§ 1º e 2º CC"],
  },
  {
    id: "suc-q12",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Garantia & Evicção",
    difficulty: "Intermediária",
    statement:
      "Encerrada a partilha entre 4 irmãos (quinhões iguais de R$ 200.000 cada), o imóvel recebido por Daniela vem a ser perdido por sentença judicial transitada em julgado em ação reivindicatória movida por terceiro (evicção), por vício de título anterior ao óbito do pai, sem culpa de Daniela. Conforme os Arts. 2.024 a 2.026 do CC:",
    options: [
      "Daniela suporta o prejuízo integralmente sozinha, pois a partilha já transitou em julgado.",
      "Os demais coerdeiros são reciprocamente obrigados a indenizar Daniela pela evicção, rateando-se o prejuízo proporcionalmente às quotas hereditárias (inclusive a da própria evicta).",
      "Apenas o inventariante responde pessoalmente pelo valor integral do imóvel.",
      "A evicção na partilha só gera indenização se houver cláusula expressa prevendo garantia no formal de partilha.",
    ],
    correctIndex: 1,
    explanation:
      "Pelo Art. 2.024 CC, os coerdeiros são RECIPROCAMENTE obrigados a indenizar-se no caso de evicção dos bens aquinhoados (só cessa se houver convenção contrária, culpa do evicto ou fato posterior à partilha — Art. 2.025). Pelo Art. 2.026, o valor da perda é rateado entre todos proporcionalmente às quotas (no exemplo, cada um dos 4 suporta R$ 50.000 de redução, então os 3 irmãos indenizam R$ 50.000 cada a Daniela, totalizando R$ 150.000).",
    articles: ["Arts. 2.024, 2.025 e 2.026 CC"],
  },
  {
    id: "suc-q13",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Partilha em Vida & Proibição",
    difficulty: "Intermediária",
    statement:
      "Sobre o direito de exigir a partilha e a validade da partilha em vida no Código Civil (Arts. 2.013 e 2.018), assinale a alternativa CORRETA:",
    options: [
      "Se o testador proibir expressamente a partilha dos bens no testamento, os herdeiros ficam impedidos de requerê-la por 10 anos.",
      "A partilha em vida feita por ascendente é nula de pleno direito por configurar pacto sucessório proibido pelo Art. 426 do CC.",
      "O herdeiro pode sempre requerer a partilha, ainda que o testador o proíba; ademais, é válida a partilha feita por ascendente em vida ou por testamento, desde que não prejudique a legítima dos herdeiros necessários.",
      "Apenas os herdeiros podem pedir a partilha, não possuindo legitimidade os credores ou cessionários de herdeiro.",
    ],
    correctIndex: 2,
    explanation:
      "Veja a literalidade no Vade: Art. 2.013 CC ('O herdeiro pode sempre requerer a partilha, ainda que o testador o proíba, cabendo igual faculdade aos seus cessionários e credores') e Art. 2.018 CC ('É válida a partilha feita por ascendente, por ato entre vivos ou de última vontade, contanto que não prejudique a legítima dos herdeiros necessários').",
    articles: ["Art. 2.013 CC", "Art. 2.018 CC"],
  },
  {
    id: "suc-q14",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Inventário Extrajudicial & CNJ",
    difficulty: "Intermediária",
    statement:
      "Em relação ao inventário e partilha extrajudicial (Art. 610 do CPC/2015 combinado com a Resolução CNJ nº 35/2007, atualizada pela Resolução CNJ nº 571/2024), assinale a alternativa CORRETA:",
    options: [
      "É dispensável a assistência de advogado na escritura pública de inventário extrajudicial quando o valor dos bens for inferior a 1.000 salários mínimos.",
      "Com a atualização da Resolução CNJ nº 571/2024, admite-se o inventário e a partilha extrajudicial mesmo quando houver herdeiro menor ou incapaz, desde que haja consenso, o pagamento do quinhão do incapaz ocorra em parte ideal em cada um dos bens e haja manifestação favorável do Ministério Público.",
      "A escritura pública de inventário extrajudicial depende de posterior homologação por sentença judicial para ser registrada no Cartório de Registro de Imóveis.",
      "Existindo qualquer discordância entre os herdeiros maiores e capazes, o tabelião pode decidir o litígio por escritura pública.",
    ],
    correctIndex: 1,
    explanation:
      "A Resolução CNJ nº 571/2024 modernizou a Res. 35/2007 permitindo inventário extrajudicial com menores/incapazes desde que: (1) consenso entre os interessados; (2) assistência de advogado (sempre obrigatória — Art. 610, §2º CPC); (3) pagamento do quinhão do incapaz em parte ideal em cada bem inventariado; e (4) manifestação favorável do Ministério Público. Além disso, a escritura independe de homologação judicial (Art. 610, §1º CPC).",
    articles: ["Art. 610, §§ 1º e 2º CPC", "Resolução CNJ nº 571/2024"],
  },
  {
    id: "suc-q15",
    subject: "sucessoes",
    topic: "vade",
    topicLabel: "Dívidas do Espólio",
    difficulty: "Básica",
    statement:
      "Arthur faleceu deixando R$ 200.000 em bens e uma dívida bancária comprovada de R$ 350.000. Seus dois filhos (maiores e financeiramente bem-sucedidos) abrem o inventário. À luz dos Arts. 1.792 e 1.997 do Código Civil, como responderão os filhos por essa dívida?",
    options: [
      "Os filhos responderão com seu patrimônio pessoal pelos R$ 150.000 excedentes, em virtude do princípio da saisine.",
      "A herança responde pelas dívidas apenas até o limite das forças da herança (R$ 200.000), não respondendo os herdeiros com patrimônio próprio pelo saldo remanescente de R$ 150.000.",
      "Com o falecimento do devedor, todas as dívidas bancárias se extinguem automaticamente, ficando os R$ 200.000 livres para os filhos.",
      "Apenas o filho nomeado inventariante responde pessoalmente pela diferença de R$ 150.000.",
    ],
    correctIndex: 1,
    explanation:
      "Princípio da responsabilidade intra vires hereditatis (Art. 1.792 e Art. 1.997 CC): o patrimônio do falecido (herança) responde pelas dívidas, mas o herdeiro NUNCA responde por encargos superiores às forças da herança! Os R$ 200.000 pagam parcialmente o banco e os herdeiros não tiram um centavo do próprio bolso.",
    articles: ["Art. 1.792 CC", "Art. 1.997 CC"],
  },
];
