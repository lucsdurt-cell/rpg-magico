// Cronologia de referência: intervalos não são eventos confirmados na campanha.
const records=[
['founding','Fundação de Hogwarts','0990','1000','approximate','location.hogwarts',2,'public','Quatro fundadores estabelecem uma escola de magia.'],
['statute','Estatuto Internacional de Sigilo','1689','1692','range',null,1,'public','A comunidade mágica estabelece regras internacionais de sigilo.'],
['grindelwald','Confronto de Dumbledore e Grindelwald','1945','1945','year',null,1,'public','O conflito associado à ascensão de Grindelwald termina com sua derrota.'],
['firstwar','Primeira Guerra Bruxa','1970','1981','approximate','location.uk',1,'public','Período de violência e resistência ligado à ascensão de Voldemort.'],
['defeat1981','Fim da primeira ascensão de Voldemort','1981-10-31','1981-10-31','day','location.godrics',1,'public','Voldemort perde poder; o acontecimento marca o fim da primeira guerra.'],
['entry1991','Preparação escolar de 1991','1991-07-01','1991-09-01','range','location.diagon',1,'public','Estudantes preparam materiais para o início do ano letivo.'],
['train1991','Partida do Expresso de Hogwarts','1991-09-01','1991-09-01','day','location.express',1,'public','A viagem do começo do ano escolar reúne novos e antigos estudantes.'],
['sorting1991','Seleção das casas em 1991','1991-09-01','1991-09-01','day','location.hogwarts',1,'public','A cerimônia recebe os novos alunos da escola.'],
['troll','Incidente de Halloween','1991-10-31','1991-10-31','day','location.hogwarts',1,'restricted','Um incidente interrompe a celebração escolar.'],
['norbert','Incidente com uma criatura','1992-04','1992-06','range','location.hogwarts',1,'secret','Acontecimentos envolvendo um dragão exigem discrição.'],
['stone','Incidente da Pedra Filosofal','1992-06','1992-06','month','location.hogwarts',1,'secret','A proteção do artefato é posta à prova.'],
['chamber','Ataques em Hogwarts','1992-10','1993-06','range','location.hogwarts',2,'restricted','Uma série de incidentes provoca insegurança entre estudantes.'],
['diary','Resolução da investigação de 1993','1993-05','1993-06','range','location.hogwarts',2,'secret','A investigação envolve um objeto de origem oculta.'],
['escape','Fuga de Sirius Black','1993-07','1993-08','range','location.azkaban',3,'public','Uma fuga da prisão bruxa provoca medidas de segurança.'],
['patronus','Acontecimentos do terceiro ano','1993-09','1994-06','range','location.hogwarts',3,'restricted','O ano escolar inclui dementadores e medidas de proteção.'],
['shrieking','Revelações na Casa dos Gritos','1994-06','1994-06','month','location.shrieking',3,'secret','Informações privadas alteram a interpretação de fatos anteriores.'],
['worldcup','Copa Mundial de Quadribol','1994-08','1994-08','month','location.uk',4,'public','Competição esportiva internacional.'],
['tri','Torneio Tribruxo','1994-09','1995-06','range','location.hogwarts',4,'public','Competição entre três escolas de magia.'],
['ball','Baile de Inverno','1994-12-25','1994-12-25','day','location.hogwarts',4,'public','Celebração associada ao torneio.'],
['return','Retorno de Voldemort','1995-06','1995-06','month','location.hangleton',4,'secret','Acontecimentos alteram a situação da guerra.'],
['umbridge','Interferência ministerial na escola','1995-09','1996-06','range','location.hogwarts',5,'public','Mudanças administrativas afetam a vida escolar.'],
['da','Organização de estudos defensivos','1995-10','1996-06','range','location.hogwarts',5,'secret','Estudantes organizam treinamento fora do currículo imposto.'],
['ministrybattle','Confronto no Ministério','1996-06','1996-06','month','location.ministry',5,'restricted','Um confronto modifica a situação pública do conflito.'],
['secondwar','Segunda Guerra Bruxa','1995','1998','range','location.uk',7,'restricted','Período de escalada do conflito mágico.'],
['tower','Acontecimentos na Torre de Astronomia','1997-06','1997-06','month','location.hogwarts',6,'secret','Acontecimentos graves modificam a direção da escola.'],
['ministrytakeover','Mudança de governo em 1997','1997-08','1997-08','month','location.ministry',7,'public','A administração mágica passa por uma ruptura política.'],
['gringotts1998','Incidente em Gringotes','1998-05','1998-05','month','location.gringotts',7,'restricted','Um incidente afeta a segurança do banco.'],
['battle','Batalha de Hogwarts','1998-05-02','1998-05-02','day','location.hogwarts',7,'public','Confronto decisivo no encerramento da segunda guerra.'],
['reconstruction','Reconstrução pós-guerra','1998','2017','approximate','location.uk',7,'public','Período posterior à guerra; muitos detalhes permanecem indefinidos.'],
['epilogue','Nova geração','2017-09-01','2017-09-01','day','location.platform',7,'restricted','A próxima geração inicia um novo período escolar.']
];
export const history=records.map(([id,name,from,to,precision,location,book,visibility,summary])=>({id:'event.'+id,kind:'event',name,aliases:[],from,to,precision,location,summary,visibility,source:{type:'literary',book,status:'reference-pending'},state:'reference-only'}));
const families=[
['potter','Potter',['harry','james','lily'],'Família ligada à geração de Harry e seus pais.'],
['weasley','Weasley',['ron','ginny','fred','george','percy','bill','charlie','molly','arthur'],'Família numerosa, com forte presença no mundo bruxo britânico.'],
['black','Black',['sirius','narcissa','bellatrix'],'Família bruxa antiga; membros possuem trajetórias distintas.'],
['malfoy','Malfoy',['draco','lucius','narcissa'],'Família ligada ao prestígio e influência social.'],
['longbottom','Longbottom',['neville'],'Família bruxa associada à história de Neville.'],
['lovegood','Lovegood',['luna','xeno'],'Família ligada ao Pasquim e a interesses incomuns.'],
['dumbledore','Dumbledore',['dumbledore','aberforth','ariana'],'Família dos irmãos Alvo, Aberforth e Ariana.'],
['crouch','Crouch',['crouch','crouchjr'],'Família com relações ministeriais.'],
['diggory','Diggory',['cedric','amos'],'Família de Cedrico e Amos.'],
['granger','Granger',['hermione'],'Família trouxa de Hermione.'],
['dursley','Dursley',['petunia','vernon','dudley'],'Família trouxa que abriga Harry durante sua infância.'],
['lestrange','Lestrange',['bellatrix','rodolphus'],'Família bruxa ligada à história das guerras.'],
['nott','Nott',['nott'],'Família de Teodoro Nott.'],
['bones','Bones',['susan'],'Família de Susana Bones.'],
['abbott','Abbott',['hannah'],'Família de Ana Abbott.'],
['ollivander','Ollivander',['ollivander'],'Família associada à fabricação de varinhas.'],
['scamander','Scamander',['newt'],'Família de Newt Scamander.']
];
export const familyDefinitions=families.map(([id,name,members,summary])=>({id:'family.'+id,kind:'family',name,aliases:[],members:members.map(x=>'character.'+x),summary,visibility:'restricted',source:{type:'literary',status:'reference-pending'}}));
export const relations=[
['james','harry','parent','1980'],['lily','harry','parent','1980'],['molly','ron','parent','1980'],['arthur','ron','parent','1980'],['lucius','draco','parent','1980'],['narcissa','draco','parent','1980'],['fred','george','twin','1978'],['xeno','luna','parent','1981'],['amos','cedric','parent','1977'],['petunia','lily','sibling',null],['vernon','dudley','parent','1980'],['petunia','dudley','parent','1980'],['harry','ron','friend','1991-09'],['harry','hermione','friend','1991-10'],['ron','hermione','friend','1991-10']
].map(([a,b,kind,from])=>({a:'character.'+a,b:'character.'+b,kind,from,visibility:'restricted',referenceOnly:true}));
