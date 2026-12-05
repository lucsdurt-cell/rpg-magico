import {el,button,panel,field,select,meter} from './elements-110.js';
import {startSparring,resolveRound,availableActions,spellCost} from '../../engine/combat.js';
import {combatSpell,trainingProfiles} from '../../data/combat.js';
const info=t=>el('p',{class:'muted'},t),labels={guard:'Defender',dodge:'Esquivar',advance:'Aproximar',retreat:'Recuar',retrieve:'Recuperar varinha',wait:'Aguardar',surrender:'Encerrar treino'};
export function combatModule(o){
 const root=el('section',{class:'module-screen','data-module':'Duelos'}),body=el('div',{});let duel=null;
 const difficulty=select(Object.entries(trainingProfiles).map(([k,p])=>[k,p.name]),'beginner',()=>{});
 const fighter=f=>panel(el('h2',{},f.name),meter('Pontos de treino (não são saúde real)',f.stamina,100),meter('Reserva simulada',f.mana,f.maxMana||1),meter('Fadiga simulada',f.fatigue,100),info('Varinha: '+(f.wand?'em mãos':'desarmado')+' · Escudo: '+f.shield+' · Incapacitação: '+f.disabled+' ação(ões)'));
 function render(){body.replaceChildren();if(!duel)return;
  const result={win:'Vitória',loss:'Derrota',draw:'Empate',surrender:'Treino encerrado'};
  body.append(panel(el('h2',{},duel.status==='active'?'Rodada '+(duel.turn+1):result[duel.result]),info('Distância: '+duel.distance+' m · Máximo de 40 rodadas'),el('div',{class:'module-grid'},fighter(duel.player),fighter(duel.opponent))));
  if(duel.status==='active'){const actions=availableActions(duel);body.append(panel(el('h2',{},'Sua decisão'),info('O oponente simulado responde de forma independente. Apenas feitiços com teoria e ensaios suficientes ficam disponíveis.'),el('div',{class:'module-tags'},actions.map(a=>{const p=a.type==='cast'?combatSpell(a.spell):null;const label=p?p.name+(a.mode==='silent-wand'?' · não verbal':'')+' ('+spellCost(duel.player,p,a.mode).toFixed(2)+' reserva)':labels[a.type];return button(label,()=>{const r=resolveRound(duel,a,duel.turn);if(r.ok){duel=r.state;render()}else body.append(info(r.reason))})}))));}
  const events=duel.history.slice().reverse().slice(0,8);body.append(panel(el('h2',{},'Registro do treino'),events.length?events.map(h=>el('article',{class:'module-entry'},el('h3',{},'Rodada '+h.turn),h.events.map(x=>info(x)))):info('Nenhuma rodada ainda.')));
 }
 root.append(el('header',{class:'module-heading'},el('p',{class:'eyebrow'},'Combate mágico · 12'),el('h1',{},'Laboratório de duelos'),info('Simulação isolada, sem alterar tempo, saúde, inventário, atributos ou salvamento da campanha.')),panel(field('Oponente de treino',difficulty),button('Iniciar nova simulação',()=>{try{duel=startSparring(o.data.state,o.data.development,difficulty.value);render()}catch(e){body.replaceChildren(info(e.message))}}),info('Os adversários são perfis artificiais de teste, não NPCs reais. Sair desta tela descarta o duelo.')),body);return root
}
