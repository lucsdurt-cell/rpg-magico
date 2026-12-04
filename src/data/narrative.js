// Original, provisional scenes. No canonical NPC library or future facts.
export const actors=Object.freeze({
 iris:{id:'iris',name:'Íris Vale',role:'estudante',voice:'curiosa, espontânea e pouco cerimoniosa'},
 tomas:{id:'tomas',name:'Tomás Reed',role:'estudante',voice:'metódico, reservado e cuidadoso'},
 clara:{id:'clara',name:'Clara Finch',role:'responsável por uma mesa de informações',voice:'prática, cordial e direta'},
 elias:{id:'elias',name:'Elias Ward',role:'visitante adulto',voice:'calmo, irônico e independente'}
});
export const scenes=Object.freeze({
 letter:{title:'Uma carta fora do comum',arc:'Primeiras possibilidades',kind:'introduction',actor:null,paragraphs:[
 'A manhã começa sem grandes anúncios. Há coisas que ainda precisam ser feitas, planos que podem esperar e o ruído cotidiano do mundo ao redor. Nada obriga um dia aparentemente comum a tornar-se memorável.',
 'Uma carta está disponível para leitura. O envelope é firme e a apresentação cuidadosa; o conteúdo menciona a possibilidade de uma formação mágica. Não há explicação completa de tudo o que isso significará, nem garantia de que aceitar seja a única escolha possível.',
 'Algumas perguntas são imediatas: de onde veio a correspondência, o que se espera de quem a recebe e quais preparativos seriam necessários? Outras só poderão ser respondidas com experiência. Por ora, não há professor à sua frente nem um guia capaz de explicar cada detalhe.',
 'A carta não substitui uma decisão. Ela abre uma possibilidade. É possível examiná-la com atenção, pensar em como conversar com outras pessoas ou simplesmente reservar algum tempo antes de responder.'
 ],choices:[['examine','Examinar a carta e procurar informações concretas.'],['question','Separar as perguntas que gostaria de fazer ao remetente.'],['plan','Pensar nos preparativos sem assumir compromisso.'],['ignore','Deixar a carta de lado por enquanto.'],['joke','Imaginar uma resposta bem-humorada, sem enviá-la.']]},
 discovery:{title:'O limite do cotidiano',arc:'Primeiras possibilidades',kind:'reflection',actor:null,paragraphs:[
 'O ambiente que você conhece não precisa esconder um segredo em cada canto para despertar curiosidade. Uma mudança de perspectiva basta para tornar interessantes detalhes antes ignorados.',
 'Há perguntas para as quais a experiência disponível ainda não oferece resposta. Uma observação cuidadosa pode distinguir um fato de uma impressão; uma tentativa precipitada, por outro lado, pode apenas acrescentar uma dúvida àquelas que já existem.',
 'O dia permanece aberto. Não há motivo para transformar uma suspeita em certeza ou para assumir capacidades que você ainda não demonstrou. O que fazer com a curiosidade é uma escolha sua.'
 ],choices:[['observe','Observar o ambiente sem tirar conclusões precipitadas.'],['reflect','Organizar as perguntas que ainda não têm resposta.'],['study','Dedicar um período à leitura.'],['ignore','Seguir com os afazeres habituais.']]},
 school:{title:'Entre conversas e cadernos',arc:'Convivência e aprendizado',kind:'conversation',actor:'iris',paragraphs:[
 'Nas proximidades, estudantes discutem como organizar as próximas atividades. O assunto parece simples, mas nem todos concordam sobre a melhor maneira de aprender: há quem prefira tentar primeiro e quem não comece sem entender o problema.',
 'Íris Vale observa um caderno cheio de anotações, vira uma página e dá uma risada curta. Tomás Reed, ao lado, compara duas listas e risca uma linha que considera desnecessária. Nenhum dos dois parece especialmente interessado em transformar a conversa em uma competição.',
 '— Se a gente esperar entender tudo antes de tentar, vai passar a vida fazendo listas — comenta Íris.',
 '— E se tentar tudo sem entender nada, vai passar a vida corrigindo erros — responde Tomás, sem levantar muito a voz.',
 'Íris olha para você, interessada em ouvir outra opinião. A discussão não exige uma resposta certa; os dois têm razões próprias e podem discordar de qualquer sugestão.'
 ],choices:[['talk','Conversar com Íris sobre aprender pela prática.'],['question','Perguntar a Tomás como ele organiza seus estudos.'],['help','Oferecer ajuda para organizar as ideias.'],['debate','Defender que teoria e prática devem caminhar juntas.'],['joke','Responder com uma piada sobre listas intermináveis.'],['provocation','Provocar os dois, dizendo que complicam tudo.'],['observe','Escutar os argumentos sem entrar na discussão.'],['decline','Recusar participar e continuar suas atividades.']]},
 research:{title:'Perguntas melhores',arc:'Convivência e aprendizado',kind:'investigation',actor:'tomas',paragraphs:[
 'Uma discussão sobre métodos de estudo ganha um rumo mais específico. Tomás separa uma questão ampla em duas perguntas menores e comenta que a resposta de uma talvez não resolva a outra.',
 '— Não quero decorar uma explicação e descobrir depois que ela só funcionava no exemplo — diz ele. — Prefiro saber onde ela deixa de funcionar.',
 'Íris considera a ideia por um instante. — Então a gente também deveria escrever o que deu errado. Senão parece que só as tentativas bonitas existiram.',
 'O assunto oferece espaço para comparar métodos, propor uma pequena investigação ou simplesmente ouvir. Ainda não existe resultado de pesquisa: qualquer descoberta precisará de trabalho e evidência.'
 ],choices:[['question','Pedir um exemplo concreto do método.'],['debate','Questionar se o método pode ser aplicado a todos os assuntos.'],['help','Sugerir uma forma de registrar tentativas e erros.'],['study','Estudar de maneira independente.'],['joke','Brincar que os erros merecem um caderno próprio.'],['decline','Deixar a discussão para outra ocasião.']]},
 preparation:{title:'O que ainda falta',arc:'Preparativos',kind:'opportunity',actor:'clara',paragraphs:[
 'A preparação para uma mudança importante costuma trazer questões muito menos extraordinárias do que se imagina. Informações precisam ser conferidas; responsabilidades e horários, compreendidos antes de assumir compromissos.',
 'Clara Finch organiza uma mesa de informações. Ela alinha duas folhas, consulta uma anotação e volta a atenção para quem se aproxima.',
 '— Posso explicar o que sei — diz Clara. — Mas prefiro não prometer aquilo que depende de outra pessoa. Se você tem uma pergunta específica, podemos começar por ela.',
 'Há espaço para conversar sobre possibilidades, reconhecer dúvidas ou escolher outro caminho. Nenhuma aquisição, matrícula ou viagem é confirmada apenas por essa conversa.'
 ],choices:[['question','Perguntar quais informações é preciso confirmar.'],['talk','Explicar suas dúvidas à responsável.'],['plan','Organizar uma lista de preparativos.'],['observe','Escutar e conferir o ambiente.'],['joke','Inventar uma pergunta deliberadamente engraçada.'],['decline','Agradecer e não assumir nenhum compromisso.']]},
 adult:{title:'Caminhos em aberto',arc:'Vida e interesses',kind:'encounter',actor:'elias',paragraphs:[
 'A vida não se resume a uma sucessão de grandes feitos. Entre compromissos, interesses e períodos de descanso, surgem conversas que podem conduzir a novas ideias ou simplesmente tornar um dia mais agradável.',
 'Elias Ward comenta uma dificuldade comum: distinguir um projeto que vale o esforço de um projeto que apenas parece interessante à primeira vista. Ele não apresenta uma solução pronta.',
 '— Já vi gente gastar mais tempo escolhendo um caminho do que caminhando — diz, com um sorriso discreto. — Mas também conheço quem saiu correndo sem saber para onde ia.',
 'A observação não exige concordância. É possível discutir prioridades, perguntar sobre a experiência dele, fazer uma brincadeira ou deixar o assunto para outro momento.'
 ],choices:[['talk','Conversar sobre interesses e prioridades.'],['question','Perguntar como Elias decide o que vale a pena.'],['debate','Discordar da comparação e apresentar outra perspectiva.'],['joke','Brincar que escolher também pode ser uma profissão.'],['decline','Encerrar a conversa educadamente.']]},
 quiet:{title:'Um intervalo para pensar',arc:'Vida cotidiana',kind:'reflection',actor:null,paragraphs:[
 'Nem todos os acontecimentos precisam conduzir a uma descoberta. Há momentos em que a melhor maneira de compreender o que ocorreu é deixar espaço entre uma experiência e a próxima.',
 'O tempo disponível pode ser dedicado a objetivos já estabelecidos, a uma leitura ou simplesmente a uma pausa. Os planos que dependem de outras pessoas continuam sujeitos à disponibilidade delas; as atividades autorizadas permanecem sob as regras da campanha.',
 'O próximo passo não precisa ser grandioso. Uma questão concreta, uma conversa futura ou um período reservado para os próprios interesses pode dar direção ao que vem depois.'
 ],choices:[['reflect','Refletir sobre os acontecimentos anteriores.'],['study','Reservar um período para estudar.'],['rest','Descansar sem iniciar uma nova atividade.'],['plan','Reavaliar quais objetivos merecem atenção.'],['next','Continuar até o próximo acontecimento.']]}
});
export const commonChoices=[['study','Estudar por conta própria.'],['rest','Reservar um período para descansar.'],['observe','Observar antes de agir.'],['reflect','Refletir sobre o que aconteceu.'],['next','Deixar o tempo seguir até a próxima situação.']];
