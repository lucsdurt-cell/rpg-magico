// Original balancing values for isolated practice; not canonical ratings.
export const combatSpells=Object.freeze([
 {id:'spell.expelliarmus',name:'Expelliarmus',effect:'disarm',cost:.12,waste:.06,range:8,difficulty:2},
 {id:'spell.protego',name:'Protego',effect:'shield',cost:.14,waste:.07,range:0,difficulty:3},
 {id:'spell.stupefy',name:'Estupefaça',effect:'stun',cost:.20,waste:.10,range:10,difficulty:3},
 {id:'spell.petrificus',name:'Petrificus Totalus',effect:'bind',cost:.18,waste:.09,range:6,difficulty:2},
 {id:'spell.finite',name:'Finite Incantatem',effect:'dispel',cost:.10,waste:.05,range:8,difficulty:2}
].map(Object.freeze));
export const combatSpell=id=>combatSpells.find(s=>s.id===id);
export const trainingProfiles=Object.freeze({
 beginner:Object.freeze({name:'Oponente simulado iniciante',stats:8,mana:2,practice:35}),
 intermediate:Object.freeze({name:'Oponente simulado intermediário',stats:30,mana:5,practice:60}),
 advanced:Object.freeze({name:'Oponente simulado avançado',stats:100,mana:12,practice:85})
});
