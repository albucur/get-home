/* GET HOME progress for the vault demo. Same shape Build the Suit's store.js exposes (get().ch[n].built / .subs[k]), keyed by build. localStorage key gh.v1 */
window.PW_STORE=(function(){
 const KEY='gh.v1';
 function load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
 function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
 function fresh(){return {ch:{}}} /* v05: a new game starts with nothing decrypted; laws decrypt as the builds are played */
 return {
  get(){let s=load();if(!s){s=fresh();save(s)}s.ch=s.ch||{};return s},
  done(n){const s=this.get();s.ch[n]={built:true,subs:{1:true}};save(s);window.dispatchEvent(new CustomEvent('pw-built',{detail:n}))},
  isDone(n){const c=this.get().ch[n];return !!(c&&c.built)},
  reset(){save(fresh())}
 };
})();
