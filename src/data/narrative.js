import {canonActors,canonScenes,canonExtras} from './canon-scenes.js';
// Original, provisional scenes. No canonical NPC library or future facts.
export const actors=Object.freeze({...canonActors,
 iris:{id:'iris',name:'Íris Vale',role:'estudante',voice:'curiosa, espontânea e pouco cerimoniosa'},
 tomas:{id:'tomas',name:'Tomás Reed',role:'estudante',voice:'metódico, reservado e cuidadoso'},
 clara:{id:'clara',name:'Clara Finch',role:'responsável por uma mesa de informações',voice:'prática, cordial e direta'},
 elias:{id:'elias',name:'Elias Ward',role:'visitante adulto',voice:'calmo, irônico e independente'}
});
export const scenes=Object.freeze({...canonScenes,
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
 letterQuestions:{title:'As perguntas entre as linhas',arc:'Primeiras possibilidades',kind:'investigation',actor:null,paragraphs:[
 'A carta pode ser lida mais de uma vez sem que o sentido de todas as palavras se torne imediatamente claro. Algumas expressões parecem pressupor uma familiaridade que você talvez não possua. É diferente de um convite comum: antes de decidir, há informações que precisam ser verificadas.',
 'Uma maneira de começar é separar o que o documento realmente diz daquilo que seria fácil imaginar. Quem seria responsável pelos preparativos? Haveria outras formas de formação? O que acontece se alguém não responder imediatamente? Por enquanto, são perguntas, não respostas.',
 'O envelope permanece ao alcance. Não se ouvem passos de um visitante misterioso, não há uma explicação pronta surgindo do nada. A próxima iniciativa pode ser sua, mas não há obrigação de responder agora.'
 ],choices:[['examine','Reexaminar o documento com atenção.'],['plan','Organizar uma lista de questões e preparativos.'],['reflect','Pensar sobre o que a possibilidade significa.'],['ignore','Deixar a correspondência de lado.'],['joke','Imaginar a carta de resposta mais absurda possível.']]},
 preparationsHome:{title:'O que cabe nos planos',arc:'Primeiras possibilidades',kind:'reflection',actor:null,paragraphs:[
 'Antes de uma viagem ou de uma decisão importante, existe um intervalo que raramente recebe atenção. É o momento em que a possibilidade deixa de ser apenas uma ideia e começa a encontrar perguntas práticas.',
 'Uma lista de dúvidas não resolve todas elas, mas permite perceber quais dependem de informações que ainda não chegaram. Não é preciso presumir recursos disponíveis, comprar materiais ou definir um destino que ainda não foi confirmado.',
 'Talvez seja mais sensato dedicar o restante do período a interesses que já fazem parte de sua vida. Ou talvez haja algo na correspondência que mereça outra leitura. As duas possibilidades permanecem abertas.'
 ],choices:[['plan','Continuar organizando os preparativos.'],['reflect','Reconsiderar as prioridades.'],['study','Dedicar um período aos estudos.'],['ignore','Adiar a questão para outro dia.']]},
 notebook:{title:'O caderno sem assinatura',arc:'Pequenas investigações',kind:'mystery',actor:'tomas',paragraphs:[
 'Tomás encontra um caderno sem assinatura nas proximidades. Ele não o abre de imediato. A capa é comum, marcada por vincos, e não há indicação de que contenha algo extraordinário.',
 'Íris se aproxima, observa a capa e pergunta: — Será que alguém está procurando isso? Se fosse meu, eu já teria revirado metade do lugar.',
 '— Antes de sair perguntando, poderíamos verificar se há um nome do lado de fora — responde Tomás. Ele vira o caderno com cuidado, sem examinar as páginas.',
 'Não existe prova de que o objeto tenha relação com algum segredo. A questão imediata é o que fazer com um pertence encontrado, e o que se pode descobrir sem invadir a privacidade de outra pessoa.'
 ],choices:[['observe','Observar apenas a capa e o exterior do caderno.'],['question','Perguntar se alguém reconhece o objeto.'],['help','Sugerir que procurem o responsável pelo local.'],['debate','Discutir os limites de uma investigação.'],['joke','Brincar que o dono talvez seja um grande colecionador de cadernos.'],['decline','Não participar da investigação.']]},
 disagreement:{title:'Uma ideia, duas opiniões',arc:'Convivência e aprendizado',kind:'conversation',actor:'iris',paragraphs:[
 'Íris propõe que um assunto difícil seja discutido em conjunto. Tomás prefere terminar suas próprias anotações primeiro. A diferença é pequena, mas a conversa revela duas maneiras de lidar com o mesmo problema.',
 '— Se cada um ficar no seu canto até saber tudo, para que conversar? — pergunta Íris, apoiando o caderno na mesa.',
 'Tomás responde sem pressa: — Para comparar ideias. Não para alguém ter de esperar enquanto eu ainda tento entender a primeira parte.',
 'O desacordo não precisa terminar em rivalidade. Há espaço para uma sugestão intermediária, uma brincadeira que alivie a tensão ou a simples decisão de não interferir.'
 ],choices:[['debate','Propor uma solução intermediária.'],['question','Perguntar o que cada um considera mais útil.'],['help','Oferecer-se para organizar os tópicos.'],['provocation','Dizer que os dois estão perdendo tempo discutindo.'],['joke','Sugerir, em tom de brincadeira, um campeonato de anotações.'],['observe','Deixar os dois terminarem a conversa.'],['decline','Não tomar partido.']]},
 quiet:{title:'Um intervalo para pensar',arc:'Vida cotidiana',kind:'reflection',actor:null,paragraphs:[
 'Nem todos os acontecimentos precisam conduzir a uma descoberta. Há momentos em que a melhor maneira de compreender o que ocorreu é deixar espaço entre uma experiência e a próxima.',
 'O tempo disponível pode ser dedicado a objetivos já estabelecidos, a uma leitura ou simplesmente a uma pausa. Os planos que dependem de outras pessoas continuam sujeitos à disponibilidade delas; as atividades autorizadas permanecem sob as regras da campanha.',
 'O próximo passo não precisa ser grandioso. Uma questão concreta, uma conversa futura ou um período reservado para os próprios interesses pode dar direção ao que vem depois.'
 ],choices:[['reflect','Refletir sobre os acontecimentos anteriores.'],['study','Reservar um período para estudar.'],['rest','Descansar sem iniciar uma nova atividade.'],['plan','Reavaliar quais objetivos merecem atenção.'],['next','Continuar até o próximo acontecimento.']]}
});
export const commonChoices=[['study','Estudar por conta própria.'],['rest','Reservar um período para descansar.'],['observe','Observar antes de agir.'],['reflect','Refletir sobre o que aconteceu.'],['next','Deixar o tempo seguir até a próxima situação.']];

export const sceneExtras=Object.freeze({...canonExtras,
 letter:[
 'O que chama atenção não é uma demonstração de poder, mas a simplicidade com que a correspondência trata uma possibilidade incomum. O papel não se move, o texto não muda diante dos olhos. Se há algo extraordinário por trás dele, o documento sozinho não permite concluir de que maneira funciona.',
 'Há uma diferença entre receber um convite e compreender o mundo que o produziu. Por exemplo, a existência de um lugar destinado à formação mágica não responde às perguntas sobre como alguém chega até lá, como vive durante os estudos ou quais conhecimentos são esperados no primeiro dia. O conteúdo que falta é tão importante quanto aquele que está diante de você.',
 'Também existe a questão das pessoas que fazem parte de sua vida. A notícia poderia ser recebida com curiosidade, cautela, entusiasmo ou incredulidade. Ainda não aconteceu uma conversa sobre isso; qualquer reação dependerá de quem estiver presente e do que você decidir compartilhar. Não é preciso inventar uma resposta por eles.',
 'O dia oferece espaço para uma primeira iniciativa. Você pode fazer uma lista mental de perguntas, voltar ao documento depois de um intervalo ou considerar as possibilidades sem pressa. A decisão de procurar uma explicação não equivale à decisão de abandonar sua vida anterior. Nem o silêncio significa que a oportunidade deixou de existir.',
 'Um começo como esse tem algo de peculiar: as consequências podem ser extensas, mas a ação imediatamente disponível é pequena. A história não exige um juramento, uma demonstração ou uma escolha entre dois destinos definitivos. Existe somente uma carta, um conjunto de perguntas e a liberdade de decidir qual delas merece atenção primeiro.'
 ],
 school:[
 'Tomás vira o caderno para que a ideia que estava discutindo fique mais clara. Não há uma resposta pronta anotada na margem; são palavras soltas, setas e duas colunas que ele evidentemente considera importantes. Íris acompanha com o olhar e aponta para o espaço que restou entre elas.',
 '— Você fez duas listas para provar que uma lista não era suficiente? — pergunta ela.',
 'Tomás para por um momento, considera a observação e acaba sorrindo. — Na verdade, a segunda é para evitar que a primeira fique interminável.',
 'A conversa se torna menos solene. Um problema de aprendizagem pode ser enfrentado de maneiras diferentes, e a maneira como alguém reage a uma sugestão nem sempre diz o que fará depois. Ainda não existe um grupo de estudos formado, apenas uma troca de ideias que pode ou não levar a outra conversa.',
 'O detalhe mais interessante talvez seja a oportunidade de observar como cada pessoa argumenta. Íris tende a testar uma ideia enquanto a discute; Tomás tenta encontrar uma formulação mais precisa antes de aceitá-la. Nenhum deles conhece as intenções que você ainda não expressou.'
 ],
 research:[
 'Tomás desenha uma linha entre as duas perguntas. Em vez de tentar concluir o assunto, ele mostra onde uma resposta deveria ser conferida. É um gesto pequeno, mas torna a conversa mais concreta.',
 '— E se a conclusão estiver errada? — pergunta Íris.',
 '— Nesse caso, o registro ainda serve. Ele mostra por onde não devemos repetir exatamente a mesma tentativa.',
 'Os dois discordam sobre quanto tempo dedicar à organização antes de começar. A conversa pode conduzir a uma proposta de estudo, mas não confirma que alguém tenha dominado uma técnica ou realizado uma descoberta. Essa parte exigiria uma atividade efetiva.'
 ],
 preparation:[
 'Clara consulta a folha novamente, não porque a pergunta seja impossível, mas porque prefere distinguir o que pode responder do que depende de confirmação. Um visitante ao lado interrompe sua própria atividade por um instante e depois retorna ao que estava fazendo.',
 '— Algumas coisas são simples — ela acrescenta. — Outras parecem simples até alguém tentar resolvê-las sem a informação certa.',
 'Não há uma compra pronta, um pagamento realizado ou uma autorização assinada. O valor da conversa está em reduzir dúvidas e descobrir quais ainda precisam de uma resposta. Você pode decidir se quer continuar, sem que a responsável transforme uma pergunta em compromisso.'
 ],
 adult:[
 'Elias não parece esperar que uma conversa de passagem resolva todos os dilemas de uma vida. Ele considera as palavras que acabou de dizer, como quem reconhece que uma boa comparação não serve para todas as situações.',
 '— Há projetos que começam modestos e crescem. Há outros que parecem grandes antes mesmo de terem sido começados — acrescenta.',
 'O assunto permanece aberto a discordância. Uma experiência passada pode ajudar a formular uma pergunta melhor, mas não torna automaticamente um interlocutor conhecedor de suas decisões anteriores. O que você decide contar, ou deixar de contar, permanece sob seu controle.'
 ],
 discovery:[
 'Uma observação isolada não basta para distinguir o incomum do desconhecido. É possível notar alguma coisa sem compreender sua origem, e é igualmente possível não encontrar nada que justifique uma conclusão extraordinária.',
 'O intervalo entre uma hipótese e uma experiência confirmada é onde muitas investigações começam. Você pode escolher o que merece atenção, sem precisar transformar toda curiosidade em uma descoberta importante.'
 ],
 quiet:[
 'Há perguntas que permanecem abertas mesmo quando a conversa que as originou termina. Uma decisão pode esperar; uma atividade pode ser retomada em outro momento. O intervalo não apaga os registros de uma experiência anterior.',
 'Ao redor, a vida não precisa parar para que você considere seus próximos passos. Nem todo período de silêncio é um atraso na história.'
 ],
 letterQuestions:[
 'Uma das dificuldades de ler algo tão diferente de um documento habitual é resistir à vontade de preencher lacunas com suposições. Uma pergunta bem formulada pode valer mais que uma longa explicação inventada.',
 'A correspondência não oferece uma demonstração imediata de todas as possibilidades que sugere. O que está escrito pode ser examinado; aquilo que não está ainda precisa de confirmação.'
 ],
 preparationsHome:[
 'A lista possível tem duas partes: o que já se sabe e o que ainda depende de confirmação. Essa distinção torna o próximo passo menos confuso. Não é preciso resolver tudo de uma só vez.',
 'Se houver objetivos pessoais que não tenham relação com a carta, eles não deixam de existir. A oportunidade pode ser considerada ao lado deles, em vez de substituir toda a vida que existia antes.'
 ],
 notebook:[
 'O silêncio que se segue não tem nada de ameaçador. A dúvida é perfeitamente cotidiana: um objeto pertence a alguém e ninguém ali sabe a quem. A escolha de como lidar com ele pode revelar mais sobre a maneira de agir de cada pessoa do que sobre o conteúdo do caderno.',
 'Tomás deixa claro que não pretende vasculhar páginas particulares. Íris, embora curiosa, não tenta arrancar o caderno de suas mãos. A pergunta continua aberta, sem uma solução revelada por acaso.'
 ],
 disagreement:[
 'Íris parece disposta a ouvir uma proposta diferente, mas não a aceitá-la apenas porque alguém a formulou com confiança. Tomás deixa um espaço entre as anotações, como se estivesse reservando lugar para uma possibilidade que ainda não foi apresentada.',
 'O resultado de uma conversa como essa pode ser modesto: uma ideia considerada, uma discordância mantida, uma pergunta para outra ocasião. Não precisa ser convertido em uma amizade instantânea ou um compromisso permanente.'
 ]
});
