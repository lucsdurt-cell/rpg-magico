import {characters} from './lore/characters.js';
// Original dialogue and encounter proposals, not events from the books.
const eligible=['harry','hermione','ron','neville','draco','luna','mcgonagall','flitwick','hagrid','ollivander','pince'];
const extraVoices={ollivander:['— Podemos examinar as possibilidades, sem compromisso.','— Ainda não há informação suficiente para escolher.','— Não recomendaria essa escolha.'],pince:['— Consulte o catálogo e conserve os livros.','— Essa questão exige mais cuidado.','— Essa área não está disponível sem autorização.']};
export const canonActors=Object.fromEntries(characters.filter(c=>eligible.includes(c.id.slice(10))).map(c=>{const short=c.id.slice(10),id='canon_'+short;return [id,{id,name:c.name,aliases:c.aliases,role:c.schoolStart?'estudante':'adulto',voice:c.dialogue?.[0]??c.summary,replies:c.dialogue?.slice(1)??extraVoices[short],reference:c.id}]}));
export const canonScenes={
 canon_train:{title:'Conversas no Expresso',arc:'Primeiro ano',kind:'conversation',actor:'canon_ron',people:['canon_harry','canon_ron'],paragraphs:[
 'O trem avança, deixando a paisagem urbana para trás. O som das rodas nos trilhos mistura-se às conversas que vêm dos compartimentos. Há estudantes que já conhecem a viagem e outros que tentam compreender o que os aguarda no fim dela.',
 'Num compartimento, dois alunos conversam sobre a escola. Um deles se apresenta como Rony Weasley; o outro, Harry Potter. A conversa ainda é recente, e ambos parecem mais interessados nas perguntas do momento do que em estabelecer grandes amizades.',
 '— Dizem que as casas competem por uma taça durante o ano — comenta Rony. — Meus irmãos falam bastante disso.',
 'Harry olha pela janela por um instante. — Deve ser estranho descobrir onde a gente vai ficar antes mesmo de conhecer o lugar.',
 'Rony volta-se para você. — E você? Já sabe alguma coisa sobre a escola?',
 'A pergunta não exige revelar suas experiências ou aceitar a companhia dos dois. O corredor continua movimentado e a viagem ainda está em curso.'
 ],choices:[['talk','Conversar com Rony sobre as tradições da escola.'],['question','Perguntar a Harry o que ele espera encontrar.'],['observe','Escutar a conversa antes de participar.'],['joke','Fazer uma brincadeira sobre a competição entre as casas.'],['debate','Discutir se a seleção de casas importa tanto quanto dizem.'],['decline','Despedir-se e deixar os estudantes conversarem.']]},
 canon_school:{title:'Entre os livros e o corredor',arc:'Primeiro ano',kind:'conversation',actor:'canon_hermione',people:['canon_hermione','canon_neville'],paragraphs:[
 'O movimento do castelo diminui entre uma atividade e outra. Em um espaço comum, Hermione Granger compara o conteúdo de duas anotações. Neville Longbottom olha as páginas com alguma hesitação, tentando acompanhar a explicação.',
 '— Não basta decorar o que acontece — diz Hermione. — Se uma coisa dá errado, precisamos entender por quê.',
 'Neville esfrega a nuca. — E se eu lembrar de uma parte, mas esquecer o resto?',
 '— Então começa pela parte de que você se lembra. Podemos verificar a outra.',
 'Ela não se apresenta como especialista em toda a magia. Ambos estão no início da formação escolar e ainda têm muito a aprender. O diálogo gira em torno de estudar melhor, não de dominar técnicas avançadas.',
 'Neville fecha seu caderno por um instante e olha para você. Há espaço para uma sugestão, uma pergunta ou simplesmente para continuar observando.'
 ],choices:[['talk','Conversar com Hermione sobre métodos de estudo.'],['question','Perguntar a Neville quais conteúdos considera difíceis.'],['help','Oferecer ajuda para organizar as anotações.'],['debate','Discutir a importância de teoria e prática.'],['joke','Fazer uma piada sobre o tamanho das listas de estudo.'],['provocation','Provocar Hermione dizendo que estudar tanto não resolve tudo.'],['observe','Acompanhar a conversa em silêncio.'],['decline','Continuar suas próprias atividades.']]},
 canon_teacher:{title:'Precisão antes da pressa',arc:'Formação mágica',kind:'conversation',actor:'canon_flitwick',people:['canon_flitwick'],paragraphs:[
 'Filius Flitwick detém-se por um momento diante de uma pergunta sobre o aprendizado de magia. O professor parece dar atenção especial à diferença entre compreender uma explicação e executar uma técnica.',
 '— O entusiasmo ajuda — comenta ele. — Mas a precisão merece tanta atenção quanto a vontade de produzir um efeito.',
 'Ele não entrega uma técnica avançada, nem pede uma demonstração sem preparação. Em vez disso, oferece a possibilidade de esclarecer uma dúvida sobre o método de estudo.',
 'O encontro não substitui uma aula completa. Uma pergunta específica talvez renda orientação; um pedido que envolva conhecimento restrito poderá ser recusado.'
 ],choices:[['question','Perguntar a Flitwick como melhorar a precisão.'],['talk','Conversar sobre dificuldades de concentração.'],['debate','Perguntar se a prática vale mais que a teoria.'],['observe','Escutar a orientação sem interromper.'],['joke','Fazer uma brincadeira sobre exercícios de precisão.'],['decline','Agradecer e não prolongar a conversa.']]},
 canon_diagon:{title:'Vitrines do Beco Diagonal',arc:'Preparativos',kind:'exploration',actor:'canon_ollivander',people:['canon_ollivander'],paragraphs:[
 'O Beco Diagonal concentra comércio, serviços e os preparativos de muitas famílias bruxas. Nas vitrines há livros, vestes e instrumentos que parecem ter sido organizados para uma rotina muito diferente daquela das ruas comuns de Londres.',
 'A fachada da loja de Olivaras é discreta. Garrick Olivaras está disponível para conversar sobre varinhas; seu interesse volta-se mais para os materiais e a compatibilidade do que para promessas de poder.',
 '— Uma varinha não torna dispensável a prática — explica. — A escolha precisa ser considerada com cuidado.',
 'A conversa não confirma uma compra e não retira dinheiro da campanha. O comércio e a compatibilidade especializada serão resolvidos por sistemas próprios. Por enquanto, você pode formular perguntas, observar os materiais ou encerrar o encontro.',
 'Do lado de fora, a circulação de pessoas continua. A oportunidade de conhecer um comerciante não obriga você a adquirir um objeto.'
 ],choices:[['question','Perguntar a Olivaras sobre os materiais usados em varinhas.'],['talk','Conversar sobre a importância da compatibilidade.'],['observe','Observar a loja sem tocar nos produtos.'],['plan','Organizar os preparativos escolares.'],['decline','Agradecer e deixar a compra para outra ocasião.']]},
 canon_library:{title:'Uma consulta à biblioteca',arc:'Formação mágica',kind:'investigation',actor:'canon_pince',people:['canon_pince'],paragraphs:[
 'As estantes da biblioteca reúnem obras de diversos períodos e assuntos. Madame Pince observa o movimento com a atenção de quem conhece o valor de um livro bem conservado.',
 '— Se precisa de uma obra, comece pelo assunto — diz ela. — E não confunda a existência de um livro com autorização para consultá-lo.',
 'Há livros comuns de estudo e áreas de acesso controlado. Nenhum conteúdo restrito foi revelado e nenhum feitiço foi aprendido apenas por entrar na biblioteca. Você pode pedir orientação sobre o catálogo acessível ou reservar um período de leitura.',
 'O silêncio do lugar é interrompido somente por pequenas movimentações entre as mesas.'
 ],choices:[['question','Perguntar a Madame Pince como localizar material de estudo.'],['study','Ler materiais acessíveis sem buscar áreas restritas.'],['observe','Examinar a organização das estantes.'],['talk','Conversar sobre os cuidados com os livros.'],['decline','Encerrar a consulta.']]},
 canon_luna:{title:'Uma observação diferente',arc:'Convivência escolar',kind:'conversation',actor:'canon_luna',people:['canon_luna'],paragraphs:[
 'Luna Lovegood acompanha o movimento dos estudantes com uma atenção tranquila. Quando alguém discorda de uma opinião sua, ela não parece considerar necessário transformar a diferença em disputa.',
 '— Às vezes as pessoas olham para uma coisa por tanto tempo que deixam de notar o que está ao lado — comenta. A observação é sobre o que acontece ao redor, não uma revelação sobre algum segredo do castelo.',
 'Ela faz uma pausa, deixando espaço para outra interpretação. Uma conversa pode começar a partir de uma curiosidade, de uma discordância ou de um assunto cotidiano.',
 'Não existe amizade ou vínculo amoroso confirmado. A interação é uma oportunidade, e o que dela resultar dependerá das experiências de ambos.'
 ],choices:[['talk','Conversar com Luna sobre maneiras diferentes de observar o mundo.'],['question','Perguntar o que chamou a atenção dela.'],['debate','Apresentar uma interpretação diferente.'],['joke','Brincar sobre a distração dos estudantes.'],['observe','Escutar sem interromper.'],['decline','Despedir-se com educação.']]}
};
export const canonExtras={
 canon_train:['O ruído da viagem oferece pequenos intervalos entre as falas. Rony parece à vontade ao falar da família, mas não possui resposta para todas as dúvidas de Harry. Quando a conversa muda de assunto, ambos continuam atentos ao movimento no corredor.','Você não precisa tornar-se parte de um grupo já estabelecido. Uma primeira conversa é apenas isso: uma possibilidade de conhecer pessoas, sem presumir lealdades ou relações futuras.'],
 canon_school:['Hermione reorganiza os papéis, separando os tópicos que já consegue explicar daqueles que ainda precisam de revisão. Neville aponta para uma anotação, e ela tenta reformular o assunto em termos mais simples.','O diálogo não exige que todos adotem o mesmo método. Há uma diferença entre uma boa ideia e um resultado demonstrado. A oportunidade é descobrir como cada pessoa aborda o aprendizado.'],
 canon_teacher:['A forma como Flitwick aborda uma dúvida revela a preocupação de um professor com o processo de aprendizagem. Uma explicação pode ser útil sem se transformar em domínio instantâneo.','Ele espera uma pergunta concreta, sem interpretar seu potencial ou seus talentos como fatos que já conhece.'],
 canon_diagon:['A atividade comercial segue seu próprio ritmo. Alguns visitantes chegam acompanhados, outros conferem listas de materiais. A existência de produtos na rua não significa que estejam ao alcance de todos.','Olivaras mantém a atenção nas questões que pode esclarecer, sem presumir uma decisão de compra.'],
 canon_library:['Pince distingue as perguntas sobre onde encontrar uma obra daquelas que exigem autorização para acessá-la. Uma consulta ao catálogo não remove essa restrição.','O conhecimento disponível depende de leitura e estudo; o encontro não transforma uma referência bibliográfica em uma habilidade.'],
 canon_luna:['Luna parece confortável com um momento de silêncio. Ela não exige que você concorde, e sua maneira de responder não equivale a conhecer suas experiências particulares.','A conversa pode permanecer leve ou seguir uma questão mais específica, sem obrigar nenhum dos envolvidos a assumir compromissos.']
};
