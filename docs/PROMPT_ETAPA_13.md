# PROMPT DE IMPLEMENTAÇÃO — ETAPA 13
## Patronos, Animagia, Metamorfomagia, Legilimência, Oclumência e magia mental
Versão-alvo 0.13.0 Alpha. Implementar incrementalmente, sem iniciar etapa 14. Este documento expande o roadmap existente; não é prova de conclusão. A etapa 12 permanece parcial, laboratório isolado validado; não pressupor combate persistente.
## 1. Auditoria e invariantes
- Leia CLAUDE.md, PROJECT_STATUS.md, README.md, ROADMAP, ARCHITECTURE, GAME_RULES, LORE, TESTS, CHANGELOG, ETAPA_01–12 e documentação intermediária existente. Inspecione código, árvore, CI e contratos reais.
- Preserve Interface 075, sprites artísticos, criação e receitas de retrato, saves IndexedDB, ramificações, relógio único, autonomia, lore local, narrador procedural e capítulos literários longos. Não introduza API externa obrigatória, runtime pesado ou assets definitivos.
- Diferencie cânone literário, fontes oficiais complementares, adaptação, regra original e descoberta da campanha. Não invente incantação, equivalência, efeito ou valor canônico. Use a biblioteca local sem incorporar livros integrais.
- Preserve 12 atributos, potencial ilimitado sem crescimento exponencial, talentos validados, retorno decrescente, fadiga, reserva, pré-requisitos, tempo e recuperação. O narrador propõe, o motor valida. Não duplique regras e efeitos.
- Separe preferência de criação, talento natural, manifestação espontânea, exposição, teoria, prática, consistência, controle, adaptação, domínio e qualificação institucional. Nenhuma preferência de forma é domínio.
## 2. Modelo comum
- Definições estáveis e versionadas por capacidade, variantes, fontes, requisitos AND/OR, materiais, autorizações, custo mínimo, condições, visibilidade, dificuldade, limite e dependências futuras.
- Registros individuais por personagem e campanha: teoria, prática, precisão, consistência, eficiência, adaptação, consolidação, tentativas, êxitos, eventos, último uso, contexto e evidências. Sem XP genérica substituindo tudo.
- Valide toda transição, identificador, revisão, posse, ambiente, personagem, fase, fonte, reserva, fadiga, permissão, target e estado do mundo. Falhas não concedem efeito; contabilize custos reais quando a tentativa ocorre. Não use valores NaN/Infinity.
- Estados latentes e desconhecidos não aparecem em projeções de NPCs. Catálogos de referência não concedem conhecimento. Exposição real e fontes acessíveis; conhecimentos incertos marcados como hipótese.
## 3. Patrono
- Diferencie Expecto Patronum, teoria, intenção, concentração, recordação positiva escolhida pelo jogador, manifestação incorpórea, corpórea, estabilidade, duração e refinamento.
- Não imponha emoção ou memória inventada ao protagonista. Permita registrar âncora pessoal, mantê-la privada, substituí-la e treiná-la voluntariamente. Não exija trauma ou sofrimento.
- Aprendizado por mentor competente ou fonte válida; observação não equivale a execução. Considere vontade, controle, reserva, conhecimento, técnica, contexto e interferência. Não force falha inicial nem garanta sucesso por atributo.
- Forma corpórea derivada de identidade e trajetória com regra determinística documentada; preferência é opção de configuração explicitamente distinguida. Não determine automaticamente forma por casa, sexo ou poder. Forma rara não ganha bônus gratuito. Não rerrole por recarga; mudança excepcional exige evidência narrativa validada.
- Catalogar formas animais e raras/mágicas com proveniência. Forma desconhecida permanece oculta. Registre primeira manifestação, evolução, duração, proteção real, custos, interrupções e histórico.
- Proteção contra Dementadores e outras ameaças somente com resolvedores de criatura e combate efetivamente implementados. Sem dano universal, sem efeito permanente arbitrário. Patrono mensageiro é técnica separada, exige destinatário e condições. Não usar como telepatia ou transporte universal.
- Integração com combate por contrato enquanto a etapa 12 não possui combate persistente. Não declarar proteção funcional apenas por texto.
## 4. Animagia
- Animagia aprendida não é metamorfomagia, transfiguração comum, licantropia nem talento automático. Separar interesse, estudo, preparo, procedimento, transformação inicial, reversão, controle, experiência e registro institucional.
- Modelo de processo longo orientado a eventos, com requisitos e materiais verificados no inventário quando disponível, clima/calendário quando disponível e fases validadas. Não simular sucesso por passar X dias; não inventar posse. Sem ritual completo enquanto materiais/ambiente não puderem ser validados.
- Procedimento inspirado nas fontes oficiais complementares quando acessíveis; distinguir detalhes confirmados e abstrações de jogo. Interrupção, erro, recuperação e retomada documentados; não gerar dano permanente arbitrário.
- Forma individual determinada de modo estável, sem escolha automática de criatura poderosa. Preferências configuráveis não equivalem a resultado. Respeitar distinção entre animal comum e formas originais permitidas por configuração, sem apresentar hipótese como cânone.
- Transformação e reversão preservam identidade, memória, campanha, estado, equipamento e localização. Modelar limitações de fala, conjuração, objetos, mobilidade e percepção conforme forma. Sem duplicar itens, teleportar, atravessar paredes ou acessar áreas sem condições.
- Registro e não registro no Ministério tratados como condição institucional, não requisito biológico. Reputação, descoberta por testemunha e consequências somente por sistemas reais. NPCs não reconhecem automaticamente.
- Forma animal, sentidos e capacidades não concedem atributos permanentes; efeitos temporários específicos e reversíveis. Sem imunidade a dano, cura automática ou transformação de terceiros.
## 5. Metamorfomagia
- Talento natural validado no sistema de criação; não adquirível por XP comum. Diferencie talento declarado, manifestação e controle deliberado. Talento personalizado não imita automaticamente ID canônico.
- Alterações progressivas: cor de cabelo, comprimento, olhos, traços faciais e outros elementos sustentados pela lore. Limites coerentes; não conceder transformação animal, mudança de identidade, cópia de memória, juventude eterna, cura, multiplicação de massa ou alteração genética arbitrária.
- Preservar aparência original e receitas artísticas. Usar projeção derivada temporária, não editar snapshot imutável. Retrato procedural compatível pode refletir cor sem destruir arte-fonte; imagem importada permanece original, indicação textual quando não editável. Testar retorno exato.
- Duração, intensidade, concentração, custo, fadiga, interrupção e reversão. Manifestações emocionais somente como acontecimento consentido/contextual, sem atribuir sentimentos ao protagonista. Controle cresce com prática real.
- Disfarce exige observação, contexto, roupa/voz/gestos, testemunhas e percepção; sem identidade falsa automaticamente aceita. Efeitos sociais e legais só por resolvedores autorizados. Nunca revelar talento secreto de NPC por interface.
## 6. Legilimência
- Diferencie predisposição natural, reconhecimento de sinais, teoria, percepção mental, tentativa deliberada, interpretação e domínio. Não é leitura onisciente. Conhecimento acadêmico não concede acesso a todos os pensamentos.
- Prática individual (concentração, percepção) distinta de prática com parceiro. Mentor ou parceiro pode aceitar, recusar, interromper, estabelecer limites. Consentimento é requisito para treino cooperativo; ações invasivas em ficção exigem decisão explícita e consequências contextualizadas.
- Defina solicitação, alvo, proximidade, visibilidade, modalidade, resistência, condições, custo, oposição e resultado. Não usar fichas completas de NPC, arquivos de save, flags secretas ou dados futuros como resposta direta.
- Resultados: nenhum acesso, fragmento, impressão, memória limitada, interpretação incerta, resistência, interrupção, engano. Separar fato de percepção e inferência; fonte e confiança qualitativa. Não gerar recordação falsa como fato. Não permitir que uma tentativa revele todos os segredos.
- Respeitar histórico individual e visibilidade. Se não há memória acessível e validada, declarar ausência de conteúdo resolvido. Nenhum resultado inventado pelo narrador; não atribuir pensamento ao protagonista.
## 7. Oclumência e disciplina mental
- Separar foco, organização, autorregulação, ocultação, resistência, detecção de intrusão e manutenção. Palácio Mental pode organizar memórias, mas não concede imunidade ou Oclumência completa.
- Treino individual e com mentor, dificuldade gradual, recuperação e evidências de resistência. Resistência contextual contra tentativa específica, não porcentagem universal de invulnerabilidade.
- Oposição compara controle, vontade, percepção, proficiência e contexto, com limites e aleatoriedade determinística. Não basta atributo alto. Fadiga e distração afetam desempenho; falha não expõe automaticamente todo conteúdo.
- Não usar Oclumência para apagar fatos, controlar terceiros, alterar memória alheia ou impedir toda emoção. Integrar memória confirmada e privada sem vazamento.
## 8. Treinamento, rotinas e projetos
- Reusar métodos, agenda e applyOperation. Sessões reais com custo, esforço distribuído, retornos decrescentes e registros independentes. Não contar duas vezes estudo acadêmico e prática.
- Permitir rotinas de concentração, estudo, prática consentida, controle de metamorfomagia e preparo de animagia. Prioridades, pausas, abandono, retomada, conflito, recuperação e interrupção de decisões importantes.
- Projetos de Patrono corpóreo, domínio de forma e proteção mental com marcos verificados. Não premiar passagem de tempo vazia. Não automatizar ações perigosas ou invasivas do protagonista.
- NPCs estudam e evoluem de modo independente, podem recusar ensino, manter segredos, superar protagonista e abandonar objetivos. Usar agenda e simulação agregada existentes; não instanciar população inteira.
## 9. Narrativa e interface
- Aba Magias especiais com estados honestos, fontes acessíveis, pré-requisitos conhecidos, treino, histórico, evidências, formas descobertas, condições e reversão. Busca e filtros sem spoilers. Ficha e grimório refletem resultados confirmados. Não mostrar poder secreto de NPC.
- Mantenha capítulos extensos, diálogos, relações, acontecimentos e cerca de doze escolhas quando pertinentes; rotinas em segundo plano; não exibir duração estimada nas escolhas narrativas. Ações livres validadas: estudar Patrono, treinar controle, buscar mentor, iniciar projeto, interromper ou reverter. Não simular compreensão quando parser não suporta.
- Ações irreversíveis e invasivas exigem confirmação apropriada. Não conceder efeito por texto. Relatórios em marcos, não após cada exercício. Preservar aparência do jogo e responsividade 360/768/1024/1440, teclado, contraste, foco, toque, sem dependências pesadas.
## 10. Persistência e integração
- Estado opcional versionado, IDs estáveis, operações atômicas com relógio e desenvolvimento, revisão e idempotência. Migração não inventa capacidade; ramificação isola estado, restauração preserva data e aparência.
- Salvar/recuperar forma, duração, registros de tentativa, evidências, estágio de projeto, fontes, visibilidade, históricos limitados e checkpoints. Não expor segredos via exportação informativa. Verificar importação, valores inválidos, duplicações, referências, concorrência e recuperação.
- Não antecipar economia, quadribol, envelhecimento, magia inédita ou produção artística definitiva. Contratos para etapas 14–21 e combate incompleto; diferenciar contrato, catálogo e função real.
## 11. Testes de aceitação
1. Campanha comum sem poderes começa sem domínio e sem forma atribuída.
2. Nico Fieldcamp com metamorfomagia e legilimência naturais, 11 anos, 1991, potencial ilimitado, atributos iniciais 1: predisposição não concede maestria.
3. Preferência de Patrono hipogrifo ou animago tigre dente-de-sabre não concede forma; configuração original marcada como tal.
4. Teoria sem prática não manifesta poder; estudo inacessível bloqueado; talento natural sem treino não produz domínio.
5. Patrono incorpóreo e corpóreo, determinismo, reserva, fadiga, interrupção, forma e fonte; sem proteção se resolvedor indisponível.
6. Animagia: ausência de material, fases, interrupção, reversão, equipamento, limitações e registro; sem concessão por calendário.
7. Metamorfomagia: talento exigido, custo positivo, duração, reversão, aparência imutável, retrato e fork. Sem acesso indevido por talento personalizado.
8. Legilimência: parceiro recusa, alvo inexistente, resistência, fragmento conhecido, memória privada, ausência de fonte; sem vazamento via UI/relatório.
9. Oclumência: prática separada, limites, oposição e fadiga; sem imunidade absoluta.
10. Rotina em pausa/abandono não progride; avanço longo e recuperação não duplicam; NPCs evoluem de forma independente.
11. Operação repetida, concorrência, save antigo, fork, restore, export/import, estado corrompido, NaN/Infinity e referências inválidas.
12. Regressão completa das etapas 1–12, testes unitários, integração, navegador real e IndexedDB. Medir 100/1000/10000 NPCs sintéticos quando suportado; separar Node, browser, mobile real. Não inventar medições.
## 12. Organização e entrega
- 13A auditoria, 13B contratos comuns, 13C Patronos, 13D Animagia, 13E Metamorfomagia, 13F Legilimência, 13G Oclumência, 13H métodos/rotinas/NPCs, 13I narrativa e interface, 13J persistência/migração, 13K testes e documentação. Trabalhar em commits incrementais, sem force push.
- Atualizar PROJECT_STATUS, README, CLAUDE, ROADMAP, ARCHITECTURE, GAME_RULES, LORE, TESTS, CHANGELOG, ETAPA_13 e documentos específicos conforme implementação. Registrar próxima retomada exata, arquivos, decisões, fórmulas, contagens e limitações.
- Executar npm test, lint, typecheck, build e testes reais de navegador existentes; criar novos fluxos para a etapa. Registrar hashes e CI confirmados, falhas e testes não executados. Não declarar testes em execução como aprovados.
- Relatório final discrimina implementado, parcial, catalogado, contrato, planejado e não implementado, incluindo dependências da etapa 12. Etapa 13 só concluída após critérios funcionais efetivos. Não iniciar etapa 14 sem autorização.
