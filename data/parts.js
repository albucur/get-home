/* PARTS AND TOOLS (M11): what the player can grab, per build. The picker (GH.picker in assets/js/kit/ui.js) shows the set for the current build.
   items: the hab's spares (art is the intro inventory tiles; no new art). sets: which items each build offers. uses: one picker moment each, with KAY's replies.
   Add a build: list its items under sets['b<n>'] and its moments under uses. */
window.GH_PARTS={
 items:{
  sealant:{name:'Sealant tape',qty:'4 rolls',img:'assets/art/intro/tile_sealant.jpg'},
  plate:{name:'Aluminum panel',qty:'12 \u00b7 3 mm',img:'assets/art/intro/tile_plate.jpg'},
  clamps:{name:'Clamps',qty:'10',img:'assets/art/intro/tile_clamps.jpg'},
  kevlar:{name:'Kevlar cloth',qty:'2 m\u00b2',img:'assets/art/intro/tile_kevlar.jpg'},
  cartridge:{name:'LiOH canisters',qty:'6',img:'assets/art/intro/tile_cartridge.jpg'},
  tool:{name:'Rivet tool',qty:'1',img:'assets/art/intro/tile_tool.jpg'}},
 sets:{intro:['sealant','plate','clamps','kevlar','cartridge','tool'],b1:['sealant','plate','clamps','kevlar','tool'],b2:['cartridge','sealant','clamps','tool']},
 uses:{
  tear:{set:'intro',title:'The wall is leaking. What do you grab?',ask:'You have minutes, not hours. Pick the one thing that stops the hiss right now.',answer:'sealant',
   right:'Tape. Fast, ugly, and it works for now.',
   wrong:{plate:'A panel needs cutting and riveting. That\u2019s hours. We have minutes.',clamps:'Clamps hold a patch on. There\u2019s no patch yet.',
    kevlar:'Strong cloth, but it won\u2019t seal on its own. Air goes straight through the weave.',cartridge:'Those clean the air. They don\u2019t keep it in.',
    tool:'Rivets need a panel and time. Something faster.'}}}
};
