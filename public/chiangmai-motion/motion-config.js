// Design coordinates are always 1080 × 1920. Milliseconds throughout.
window.CHIANGMAI_CONFIG = {
  width:1080,height:1920,seed:7611,lanternCount:200,
  timeline:{ignite:0,reveal:1200,release:1650,flightDuration:3400,hero:5000,complete:6600},
  safeArea:{left:.18,right:.82,top:.35,bottom:.61},
  // Leave blank until real names are supplied. Text is inserted with textContent.
  names:[],
  clusters:[{x:.13,y:.14,sx:.17,sy:.13},{x:.79,y:.21,sx:.16,sy:.18},{x:.2,y:.73,sx:.2,sy:.14},{x:.83,y:.72,sx:.16,sy:.15},{x:.52,y:.87,sx:.25,sy:.06}],
  assets:{off:'assets/lantern-off.png',on:'assets/lantern-on.png',left:'assets/lantern-lean-left.png',right:'assets/lantern-lean-right.png'}
};
