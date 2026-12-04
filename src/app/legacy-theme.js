import {themes,applyPreferences,restorePreferences,saveTheme} from '../services/themes.js';
const select=document.getElementById('legacyTheme'),status=document.getElementById('themeStatus');
function refresh(){const p=restorePreferences(window);applyPreferences(document,p);select.value=p.theme}
for(const [k,t] of Object.entries(themes)){const o=document.createElement('option');o.value=k;o.textContent=t.label;select.append(o)}
refresh();select.addEventListener('change',()=>{const out=saveTheme(window,select.value);status.textContent=out.saved?'Tema salvo neste navegador.':'Tema aplicado, mas não foi possível salvar.'});
window.addEventListener('storage',e=>{if(e.key==='rpg-magico-preferences-v1')refresh()});
