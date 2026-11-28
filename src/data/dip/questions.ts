import type { QuizQuestion } from "@/types/study";

export const dipQuestions: QuizQuestion[] = [
  // ===================== GATT / OMC (10 QUESTÕES) =====================
  {
    id: "dip-q1",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Básica",
    statement:
      "Sobre a transição do GATT de 1947 para a Organização Mundial do Comércio (OMC), criada pelo Acordo de Marraquexe de 1994, assinale a alternativa CORRETA:",
    options: [
      "O GATT de 1947 já possuía personalidade jurídica internacional plena como agência especializada da ONU, razão pela qual a OMC apenas alterou sua denominação.",
      "O GATT de 1947 funcionou como acordo multilateral provisório focado no comércio de bens; já a OMC possui personalidade jurídica própria, abrange bens, serviços e propriedade intelectual e adota o princípio do compromisso único (single undertaking).",
      "A criação da OMC revogou integralmente as regras materiais do GATT, que deixaram de se aplicar ao comércio internacional de mercadorias.",
      "No sistema da OMC, os Estados-Membros podem escolher livremente a quais acordos multilaterais desejam aderir (sistema à la carte), exatamente como ocorria nos códigos da Rodada Tóquio.",
    ],
    correctIndex: 1,
    explanation:
      "O GATT 1947 vigorou provisoriamente sem personalidade jurídica própria (reunindo 'Partes Contratantes') e tratava apenas de mercadorias. Com a Rodada Uruguai e o Acordo de Marraquexe (1994), surgiu a OMC (em vigor em 1995) com personalidade jurídica internacional, cobrindo bens (GATT 1994), serviços (GATS) e propriedade intelectual (TRIPS), sob a regra do single undertaking (pacote único).",
    wrongReasons:
      "A incorreta (GATT 47 não tinha personalidade jurídica nem era agência da ONU); C incorreta (as regras foram incorporadas como GATT 1994); D incorreta (o single undertaking acabou com a adesão à la carte nos acordos multilaterais).",
    articles: ["Acordo de Marraquexe (1994)", "GATT 1994"],
    examTip: "Grave o tripé da OMC: Personalidade jurídica + Bens/Serviços/TRIPS + Single Undertaking + Consenso Negativo.",
  },
  {
    id: "dip-q2",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Básica",
    statement:
      "Determinado Estado-Membro da OMC reduz a alíquota do imposto de importação sobre café originário do País X de 15% para 5%, mas mantém a alíquota de 15% para o café similar proveniente do País Y (também Membro da OMC), inexistindo acordo regional de integração ou regime preferencial aplicável. Essa medida viola diretamente o princípio do(a):",
    options: [
      "Tratamento Nacional (Art. III do GATT).",
      "Cláusula da Nação Mais Favorecida — NMF (Art. I do GATT).",
      "Transparência Regulatória (Art. X do GATT).",
      "Proibição de Subsídios à Exportação (Art. XVI do GATT).",
    ],
    correctIndex: 1,
    explanation:
      "A Cláusula da Nação Mais Favorecida (Art. I do GATT) impõe a não-discriminação EXTERNA entre parceiros comerciais: qualquer vantagem tarifária concedida a um país deve ser estendida imediata e incondicionalmente aos produtos similares de todos os demais Membros da OMC (salvo exceções como blocos regionais do Art. XXIV ou SGP).",
    wrongReasons:
      "Tratamento Nacional (Art. III) compara produto importado já internalizado com o produto nacional — aqui a discriminação ocorreu NA FRONTEIRA entre dois países estrangeiros (X e Y).",
    articles: ["Art. I do GATT (NMF)"],
    examTip: "Discriminação entre Estrangeiro A × Estrangeiro B na fronteira = NMF (Art. I).",
  },
  {
    id: "dip-q3",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Básica",
    statement:
      "Após o desembaraço aduaneiro e regular pagamento do imposto de importação, o País Alfa passa a cobrar um imposto interno de consumo de 25% sobre vinhos importados, enquanto os vinhos nacionais similares sofrem incidência de apenas 10% do mesmo tributo. À luz do GATT/OMC, essa prática:",
    options: [
      "É lícita, pois o GATT regula apenas tarifas alfandegárias de fronteira, não interferindo na tributação interna dos Estados.",
      "Viola a Cláusula da Nação Mais Favorecida (Art. I), pois prejudica países exportadores de vinho.",
      "Viola o Princípio do Tratamento Nacional (Art. III), que veda tributação ou regulação interna discriminatória em desfavor de produtos importados similares para proteger a produção doméstica.",
      "Configura prática de dumping estatal, autorizando automaticamente retaliação unilateral sem consulta à OMC.",
    ],
    correctIndex: 2,
    explanation:
      "O Princípio do Tratamento Nacional (Art. III do GATT) proíbe que produtos importados, uma vez nacionalizados, sejam submetidos a tributos internos ou regulamentações mais onerosas do que as aplicadas a produtos nacionais similares com intuito protecionista.",
    articles: ["Art. III do GATT (Tratamento Nacional)"],
    examTip: "Produto importado já entrou no país e paga imposto interno maior que o nacional? É violação ao Art. III (Tratamento Nacional)!",
  },
  {
    id: "dip-q4",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Intermediária",
    statement:
      "Em relação às exceções juridicamente admitidas à Cláusula da Nação Mais Favorecida (NMF) no âmbito do GATT/OMC, é CORRETO afirmar que:",
    options: [
      "O Art. XXIV do GATT autoriza que Estados formem Zonas de Livre Comércio e Uniões Aduaneiras (como o Mercosul e a União Europeia), concedendo tarifas preferenciais entre seus membros sem obrigação de estendê-las aos demais membros da OMC.",
      "Não existem exceções à NMF, tratando-se de norma absoluta de jus cogens comercial.",
      "Apenas países desenvolvidos podem receber tratamento tarifário diferenciado por meio da Cláusula de Habilitação.",
      "Um Estado pode descumprir a NMF livremente sempre que sua balança comercial apresentar déficit trimestral com determinado parceiro.",
    ],
    correctIndex: 0,
    explanation:
      "O Art. XXIV do GATT consagra uma das principais exceções à NMF, permitindo acordos regionais de integração (Zonas de Livre Comércio e Uniões Aduaneiras) desde que eliminem tarifas sobre o essencial do comércio intrabloco e não elevem, em média, as barreiras frente a terceiros países. Outra exceção importante é a Cláusula de Habilitação (SGP) em favor de países em desenvolvimento.",
    articles: ["Art. I GATT", "Art. XXIV GATT", "Cláusula de Habilitação (1979)"],
  },
  {
    id: "dip-q5",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Intermediária",
    statement:
      "Empresas fabricantes de aço situadas no País Beta passam a exportar chapas de aço para o Brasil a um preço significativamente inferior ao preço normal praticado em seu próprio mercado interno, causando dano material comprovado à siderurgia brasileira. Qual medida de defesa comercial o Brasil pode adotar em conformidade com o GATT/OMC?",
    options: [
      "Medida de Salvaguarda, por se tratar de prática comercial desleal governamental.",
      "Medida Compensatória, pois toda venda abaixo do preço interno caracteriza subsídio estatal proibido.",
      "Medida Antidumping, após investigação que comprove o dumping, o dano à indústria doméstica e o nexo causal entre ambos.",
      "Cota quantitativa permanente de importação zero, conforme o Art. XI do GATT.",
    ],
    correctIndex: 2,
    explanation:
      "Quando EMPRESAS exportam produtos a preço inferior ao seu valor normal (mercado doméstico de origem), causando dano material à indústria nacional com nexo causal, caracteriza-se o DUMPING (Art. VI do GATT), combatido mediante direito ANTIDUMPING.",
    wrongReasons:
      "Salvaguarda aplica-se a comércio LEAL; Medida Compensatória combate SUBSÍDIOS concedidos por GOVERNOS; e o Art. XI proíbe (não autoriza) restrições quantitativas.",
    articles: ["Art. VI do GATT", "Acordo Antidumping da OMC"],
    examTip: "Empresa exporta abaixo do preço normal = Dumping → Antidumping. Governo financia = Subsídio → Compensatória.",
  },
  {
    id: "dip-q6",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Intermediária",
    statement:
      "Diferentemente das medidas antidumping e compensatórias, as Medidas de Salvaguarda previstas no Art. XIX do GATT caracterizam-se por:",
    options: [
      "Exigirem prova de prática comercial desleal praticada por governo estrangeiro.",
      "Serem aplicáveis em situações de comércio LEAL, diante de aumento súbito e imprevisto de importações que cause ou ameace causar prejuízo grave à indústria doméstica, possuindo caráter temporário.",
      "Terem aplicação permanente e exclusivamente direcionada ao país que mais exporta o bem, violando intencionalmente a NMF em todos os casos.",
      "Dispensarem investigação prévia e comprovação de nexo causal entre o surto importador e o prejuízo grave.",
    ],
    correctIndex: 1,
    explanation:
      "As salvaguardas (Art. XIX do GATT e Acordo sobre Salvaguardas) são uma 'válvula de escape' para o comércio LEAL: não há ilícito ou conduta desleal do exportador, mas sim um surto imprevisto de importações gerando PREJUÍZO GRAVE (padrão mais rigoroso que o dano material). São temporárias e, em regra, aplicadas de forma não seletiva (respeitando a NMF).",
    articles: ["Art. XIX do GATT", "Acordo sobre Salvaguardas"],
  },
  {
    id: "dip-q7",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Intermediária",
    statement:
      "No famoso Caso dos Pneus Reformados (DS332 — União Europeia × Brasil), julgado no Órgão de Solução de Controvérsias da OMC, o Órgão de Apelação concluiu que a proibição brasileira à importação de pneus recauchutados:",
    options: [
      "Não se enquadrava na alínea (b) do Art. XX do GATT, pois a OMC não reconhece argumentos ambientais ou sanitários como exceções ao livre comércio.",
      "Era legítima e necessária em princípio sob o Art. XX(b) (proteção da saúde humana e do meio ambiente), mas foi condenada no teste do chapeau do Art. XX em razão de discriminação arbitrária decorrente da exceção concedida ao Mercosul e de liminares judiciais.",
      "Foi integralmente mantida pela OMC sem qualquer ressalva, reconhecendo supremacia absoluta das decisões do Mercosul sobre o GATT.",
      "Configurava violação exclusiva ao Acordo TRIPS sobre propriedade intelectual de pneus.",
    ],
    correctIndex: 1,
    explanation:
      "No DS332 (Pneus Reformados), a OMC aplicou o teste em duas etapas do Art. XX: (1) reconheceu que proibir pneus reformados contribuía legitimamente para reduzir resíduos, dengue e incêndios tóxicos — logo, passou pelo Art. XX(b); (2) porém, reprovou a aplicação no chapeau do Art. XX porque a exceção ao Mercosul (e liminares internas) gerava discriminação desvinculada da finalidade ambiental.",
    articles: ["Art. XI GATT", "Art. XX(b) GATT", "Chapeau do Art. XX"],
    examTip: "Lembre sempre dos 2 passos do Art. XX: 1º Alínea (Brasil passou!) → 2º Chapeau (Brasil caiu por causa da exceção do Mercosul!).",
  },
  {
    id: "dip-q8",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Intermediária",
    statement:
      "No Órgão de Solução de Controvérsias (OSC) da OMC, qual mecanismo processual superou a principal fraqueza do antigo sistema do GATT 1947 e garantiu a efetividade da adoção dos relatórios de Painéis e do Órgão de Apelação?",
    options: [
      "A regra do consenso positivo, que exige concordância expressa do país derrotado para validar a condenação.",
      "A regra do consenso negativo (ou invertido), segundo a qual o relatório é automaticamente adotado pelo OSC, salvo se TODOS os Membros — inclusive a parte vencedora — decidirem consensualmente rejeitá-lo.",
      "O poder de veto permanente atribuído aos cinco membros permanentes do Conselho de Segurança da ONU.",
      "A possibilidade de empresas privadas executarem diretamente o patrimônio do Estado condenado perante a OMC.",
    ],
    correctIndex: 1,
    explanation:
      "No GATT 1947 vigorava o consenso positivo, permitindo que o próprio país perdedor bloqueasse a adoção do relatório. A OMC inverteu a lógica criando o CONSENSO NEGATIVO: o estabelecimento do painel, a adoção dos relatórios e a autorização de retaliação acontecem automaticamente, a menos que haja consenso de TODOS os membros em sentido contrário.",
    articles: ["Arts. 6º, 16 e 17 do ESC / DSU da OMC"],
  },
  {
    id: "dip-q9",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Difícil",
    statement:
      "No Contencioso do Algodão (DS267 — Brasil × Estados Unidos), diante da resistência norte-americana em eliminar subsídios agrícolas considerados ilegais pela OMC, o Brasil obteve autorização histórica do OSC para aplicar uma medida excepcional prevista no Art. 22.3 do DSU. Trata-se da:",
    options: [
      "Expulsão definitiva dos Estados Unidos da Organização Mundial do Comércio.",
      "Retaliação cruzada, permitindo suspender obrigações em setores diversos daquele em que ocorreu a violação (como propriedade intelectual — TRIPS — e serviços).",
      "Intervenção militar autorizada pelo Órgão de Apelação da OMC.",
      "Aplicação de tarifas acima do teto consolidado contra todos os países da União Europeia solidariamente.",
    ],
    correctIndex: 1,
    explanation:
      "A retaliação cruzada (Art. 22.3 do DSU) permite ao Estado vencedor, quando a retaliação apenas no setor de bens seria ineficaz ou prejudicial à própria economia, suspender concessões em outros acordos da OMC — no Caso do Algodão, o Brasil foi autorizado a retaliar em TRIPS (propriedade intelectual) e serviços, o que forçou os EUA a celebrarem acordo.",
    articles: ["Art. 22.3 do ESC / DSU", "Acordo SMC"],
  },
  {
    id: "dip-q10",
    subject: "dip",
    topic: "gatt",
    topicLabel: "GATT / OMC",
    difficulty: "Difícil",
    statement:
      "No Caso Camarões–Tartarugas (DS58), apreciado pelo Órgão de Apelação da OMC, firmou-se importante precedente sobre o Art. XX(g) do GATT ao decidir-se que:",
    options: [
      "Apenas recursos minerais e fósseis (como petróleo e carvão) podem ser enquadrados como 'recursos naturais exauríveis', excluindo-se animais marinhos.",
      "A expressão 'recursos naturais exauríveis' deve ser interpretada de maneira evolutiva, abrangendo recursos vivos como tartarugas marinhas; porém, medidas unilaterais rígidas e discriminatórias falham no teste do chapeau do Art. XX.",
      "Os Estados Unidos tinham plena liberdade para impor embargos unilaterais sem negociar com os países exportadores asiáticos.",
      "A proteção ambiental sobrepõe-se automaticamente ao chapeau do Art. XX, dispensando análise de discriminação arbitrária.",
    ],
    correctIndex: 1,
    explanation:
      "Em Camarões–Tartarugas (1998), o Órgão de Apelação adotou interpretação evolutiva à luz do desenvolvimento sustentável: recursos vivos ameaçados (tartarugas) são recursos naturais exauríveis (Art. XX, g). Contudo, condenou os EUA no chapeau por imporem exigência unilateral inflexível sem negociação multilateral equânime.",
    articles: ["Art. XX(g) GATT", "Chapeau do Art. XX"],
  },

  // ============= RESOLUÇÃO PACÍFICA DE CONFLITOS (10 QUESTÕES) =============
  {
    id: "dip-q11",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Básica",
    statement:
      "À luz do Art. 2º, §3º e do Art. 33 da Carta das Nações Unidas, sobre o sistema de resolução pacífica de controvérsias internacionais, assinale a alternativa CORRETA:",
    options: [
      "O Art. 33 impõe uma ordem hierárquica obrigatória, exigindo que os Estados esgotem a mediação e a conciliação antes de recorrerem à negociação direta ou à CIJ.",
      "O rol de meios pacíficos do Art. 33 é taxativo, proibindo os Estados de criarem mecanismos regionais ou personalizados.",
      "Os Estados têm o dever jurídico de resolver conflitos pacificamente, mas gozam do princípio da livre escolha dos meios, não podendo ser submetidos a tribunal internacional sem o seu consentimento.",
      "As recomendações emitidas pelo Conselho de Segurança sob o Capítulo VI da Carta da ONU possuem força vinculante equivalente a sentença judicial.",
    ],
    correctIndex: 2,
    explanation:
      "O Art. 33 da Carta da ONU apresenta um rol EXEMPLIFICATIVO sem ordem obrigatória, consagrando o princípio da livre escolha dos meios (corolário da soberania). Nenhum Estado é obrigado a submeter um litígio à arbitragem ou à CIJ sem consentimento. Além disso, resoluções do Capítulo VI são meras recomendações (não vinculantes), diferentemente do Capítulo VII.",
    articles: ["Art. 2º, §3º e Art. 33 da Carta da ONU", "Capítulo VI da Carta da ONU"],
  },
  {
    id: "dip-q12",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Básica",
    statement:
      "Em uma crise diplomática entre dois Estados vizinhos com relações rompidas, um terceiro Estado neutro oferece sua capital para sediar um encontro e atua discretamente apenas para reaproximar as partes, SEM participar das negociações e SEM propor termos de solução. Esse meio diplomático denomina-se:",
    options: [
      "Mediação.",
      "Bons Ofícios.",
      "Conciliação.",
      "Arbitragem.",
    ],
    correctIndex: 1,
    explanation:
      "Nos BONS OFÍCIOS, o terceiro limita-se a aproximar as partes e criar condições para que retomem o diálogo direto, sem integrar a mesa de negociações nem formular propostas de solução. Quando o terceiro participa ativamente e propõe soluções, passa-se à MEDIAÇÃO.",
    articles: ["Art. 33 Carta da ONU", "Convenção de Haia de 1907"],
    examTip: "Terceiro SÓ aproxima = Bons Ofícios. Terceiro participa E PROPÕE solução = Mediação.",
  },
  {
    id: "dip-q13",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Intermediária",
    statement:
      "Assinale a alternativa que distingue CORRETAMENTE o Inquérito (Investigação) da Conciliação no Direito Internacional Público:",
    options: [
      "O inquérito produz sentença vinculante sobre os fatos, enquanto a conciliação produz recomendação não vinculante.",
      "O inquérito limita-se a apurar imparcialmente os fatos controvertidos sem propor solução; a conciliação analisa tanto os fatos quanto o direito e propõe uma solução formal, ainda que não vinculante.",
      "A conciliação dispensa o consentimento das partes, ao passo que o inquérito exige autorização prévia da Corte Internacional de Justiça.",
      "O inquérito só pode ser conduzido pelo Secretário-Geral da ONU, enquanto a conciliação é exclusiva da OMC.",
    ],
    correctIndex: 1,
    explanation:
      "Ambos são meios diplomáticos (NÃO vinculantes). A diferença central está no objeto: o INQUÉRITO (fact-finding — ex.: Incidente de Dogger Bank) restringe-se à elucidação objetiva de fatos controversos; já a CONCILIAÇÃO examina os aspectos fáticos e jurídicos do litígio e apresenta um relatório propondo uma solução (que, todavia, não obriga juridicamente as partes).",
    articles: ["Art. 33 Carta da ONU"],
  },
  {
    id: "dip-q14",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Intermediária",
    statement:
      "No final da década de 1970, após a Argentina rejeitar um laudo arbitral desfavorável sobre ilhas estratégicas no extremo sul e mobilizar tropas contra o Chile, o Papa João Paulo II atuou ativamente no conflito, formulando uma proposta concreta que culminou no Tratado de Paz e Amizade de 1984. Esse episódio histórico é conhecido como:",
    options: [
      "Caso do Estreito de Corfu, exemplo de solução judicial pela CIJ.",
      "Conflito do Canal de Beagle, exemplo clássico de mediação bem-sucedida.",
      "Questão de Palmas (Missões), exemplo clássico de arbitragem internacional.",
      "Incidente de Dogger Bank, exemplo clássico de comissão de inquérito.",
    ],
    correctIndex: 1,
    explanation:
      "O Conflito do Canal de Beagle (Argentina × Chile, 1978–1984) é o paradigma latino-americano de MEDIAÇÃO internacional: após o impasse no laudo arbitral britânico, a Santa Sé atuou ativamente como mediadora e propôs a fórmula de equilíbrio territorial/marítimo que evitou a guerra.",
    articles: ["Art. 33 Carta da ONU (Mediação)"],
  },
  {
    id: "dip-q15",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Básica",
    statement:
      "A Questão de Palmas (ou Missões), decidida em 1895 pelo presidente norte-americano Grover Cleveland com defesa conduzida pelo Barão do Rio Branco em favor do Brasil frente à Argentina, constitui exemplo emblemático de:",
    options: [
      "Solução judicial proferida por corte permanente pré-constituída.",
      "Bons ofícios diplomáticos sem força vinculante.",
      "Arbitragem internacional, cujo laudo arbitral possui caráter jurídico obrigatório e definitivo para as partes.",
      "Retorsão territorial amparada no Capítulo VII da Carta da ONU.",
    ],
    correctIndex: 2,
    explanation:
      "A Questão de Palmas/Missões (1895) — assim como a Questão do Amapá (1900) e do Pirara (1904) — foi resolvida por ARBITRAGEM internacional, meio jurisdicional no qual as partes escolhem o árbitro e se comprometem a cumprir o laudo arbitral (obrigatório e definitivo).",
    articles: ["Art. 33 Carta da ONU (Arbitragem)"],
  },
  {
    id: "dip-q16",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Intermediária",
    statement:
      "A respeito da Corte Internacional de Justiça (CIJ), sediada em Haia, assinale a alternativa CORRETA:",
    options: [
      "Indivíduos e empresas multinacionais podem propor ações contenciosas diretamente contra Estados violadores de tratados perante a CIJ.",
      "No exercício de sua competência contenciosa, somente Estados podem ser partes perante a CIJ; já os pareceres consultivos podem ser solicitados pela Assembleia Geral, pelo Conselho de Segurança e por órgãos/agências autorizados da ONU.",
      "A sentença proferida pela CIJ admite recurso ordinário de apelação para a Assembleia Geral da ONU no prazo de 90 dias.",
      "O Tribunal Penal Internacional (TPI) funciona como câmara criminal interna da CIJ para julgar Estados por crimes de guerra.",
    ],
    correctIndex: 1,
    explanation:
      "Conforme o Art. 34 do Estatuto da CIJ, APENAS ESTADOS têm legitimidade na jurisdição contenciosa. A sentença é definitiva e irrecorrível (Art. 60). Já a competência consultiva (Art. 96 Carta da ONU) é acionada por AGNU, CSNU e órgãos/agências autorizadas (não por Estados diretamente). Por fim, o TPI é corte totalmente autônoma da ONU que julga indivíduos, não Estados.",
    articles: ["Arts. 34, 59 e 60 do Estatuto da CIJ", "Art. 96 da Carta da ONU"],
    examTip: "Contencioso CIJ = SÓ ESTADOS. Consultivo CIJ = SÓ órgãos/agências da ONU. TPI = INDIVÍDUOS!",
  },
  {
    id: "dip-q17",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Intermediária",
    statement:
      "No Caso do Estreito de Corfu (Reino Unido × Albânia, 1949), o primeiro caso contencioso julgado pela Corte Internacional de Justiça, a Corte firmou entendimento relevante ao decidir que:",
    options: [
      "A Albânia não tinha responsabilidade alguma, pois o Reino Unido não provou qual marinheiro depositou fisicamente as minas no estreito.",
      "O Reino Unido agiu legitimamente ao realizar varredura armada unilateral de minas em águas territoriais albanesas para obter provas.",
      "A Albânia era internacionalmente responsável por conhecer a presença de minas em suas águas e omitir-se de alertar a navegação internacional, mas o Reino Unido também violou a soberania albanesa ao realizar operação unilateral de desminagem sem consentimento.",
      "A CIJ declarou-se absolutamente incompetente para julgar questões marítimas, remetendo o caso ao Tribunal Internacional do Direito do Mar.",
    ],
    correctIndex: 2,
    explanation:
      "No Caso Estreito de Corfu (1949), a CIJ responsabilizou a Albânia pela omissão culposa diante de campo minado conhecido em suas águas (dever de não permitir o uso de seu território em prejuízo de outros Estados), mas também condenou o Reino Unido pela operação unilateral 'Retail' de desminagem em águas albanesas, rechaçando suposto direito de intervenção para produção de provas.",
    articles: ["Jurisprudência CIJ (Corfu Channel, 1949)"],
  },
  {
    id: "dip-q18",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Difícil",
    statement:
      "No histórico Caso Nicarágua × Estados Unidos (CIJ, 1986), em que os EUA tentaram impedir a análise do mérito invocando reserva à aplicação de tratados multilaterais e alegando legítima defesa coletiva, a Corte Internacional de Justiça concluiu que:",
    options: [
      "Sem a aplicação direta da Carta da ONU, não existia norma internacional proibindo o uso da força ou a intervenção nos assuntos internos de outro Estado.",
      "A proibição do uso da força e o princípio da não-intervenção vigoram de forma autônoma no Direito Internacional Costumeiro, razão pela qual a Corte julgou o mérito e condenou os EUA, rejeitando a tese de legítima defesa coletiva por ausência de ataque armado prévio.",
      "O mero fornecimento de armas a rebeldes equivale automaticamente a um 'ataque armado' nos termos do Art. 51 da Carta da ONU.",
      "A retirada voluntária do Estado réu durante o processo extingue automaticamente a competência da CIJ.",
    ],
    correctIndex: 1,
    explanation:
      "Em Nicarágua × EUA (1986), a CIJ consagrou que normas presentes em tratados (como a Carta da ONU) podem existir paralelamente como Direito Internacional Costumeiro. Condenou os EUA por violarem a não-intervenção e a proibição do uso da força, esclarecendo que a legítima defesa (Art. 51) exige um 'ataque armado' efetivo — o que não se confunde com mero auxílio logístico/armas a rebeldes. Ademais, a revelia do réu (Art. 53 do Estatuto) não impede o julgamento.",
    articles: ["Art. 2º, §4º e Art. 51 Carta da ONU", "Art. 36(2), 38 e 53 Estatuto da CIJ"],
  },
  {
    id: "dip-q19",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Intermediária",
    statement:
      "O Incidente de Dogger Bank (1904–1905), envolvendo disparos acidentais da esquadra russa contra barcos pesqueiros britânicos no Mar do Norte, é citado pela doutrina de Direito Internacional Público como o marco inaugural do uso bem-sucedido de qual meio pacífico?",
    options: [
      "Comissão Internacional de Inquérito (Investigação), prevista na Convenção de Haia de 1899.",
      "Cláusula Facultativa de Jurisdição Obrigatória da CIJ.",
      "Retaliação cruzada comercial no âmbito do GATT.",
      "Intervenção humanitária sob o Capítulo VII da Carta da ONU.",
    ],
    correctIndex: 0,
    explanation:
      "O Caso Dogger Bank (1904–1905) é o exemplo clássico de Comissão Internacional de Inquérito (fact-finding): apurou objetivamente os fatos do ataque naval, evitando uma guerra entre Reino Unido e Rússia e viabilizando indenização diplomática.",
    articles: ["Convenção de Haia de 1899", "Art. 33 Carta da ONU (Inquérito)"],
  },
  {
    id: "dip-q20",
    subject: "dip",
    topic: "conflitos",
    topicLabel: "Resolução Pacífica",
    difficulty: "Intermediária",
    statement:
      "Sobre os meios coercitivos não-bélicos no Direito Internacional Público, assinale a alternativa que diferencia CORRETAMENTE a Retorsão da Represália (Contramedida):",
    options: [
      "A retorsão envolve necessariamente força armada limitada, enquanto a represália é sempre pacífica.",
      "A retorsão é um ato inamistoso, porém LÍCITO pelo Direito Internacional (ex.: rompimento de relações diplomáticas); já a represália/contramedida é um ato em tese ILÍCITO, mas justificado como resposta proporcional a um ilícito prévio de outro Estado (vedado o uso da força).",
      "Ambas são consideradas crimes internacionais proibidos em qualquer hipótese pelo Estatuto de Roma.",
      "A represália pode ser aplicada preventivamente mesmo quando o outro Estado não cometeu qualquer violação jurídica prévia.",
    ],
    correctIndex: 1,
    explanation:
      "Essa distinção cai muito em múltipla escolha! RETORSÃO = ato duro/inamistoso, mas plenamente LÍCITO (ex.: expulsar diplomatas, cortar relações diplomáticas). REPRESÁLIA (hoje denominada CONTRAMEDIDA pela CDI) = ato que normalmente violaria obrigação internacional, mas se torna legítimo como resposta proporcional e temporária a um ilícito anterior do Estado-alvo, sendo hoje absolutamente proibido o uso de força armada.",
    articles: ["Arts. 49–54 Projeto da CDI sobre Responsabilidade Estatal"],
    examTip: "Retorsão = ato LÍCITO (inamistoso). Represália/Contramedida = ato em tese ILÍCITO em resposta a ilícito prévio (sem força armada!).",
  },
];
