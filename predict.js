/* Exact inference for the exported sklearn binary GradientBoostingClassifier. */
(function(root){'use strict';
 function predict(model,values){
  const x=model.features.map(f=>{const n=Number(values[f]);if(!Number.isFinite(n))throw Error('All readings must be finite numbers.');return Math.fround(n)});
  let score=model.base;
  for(const t of model.trees){let node=0;while(t.left[node]!==-1)node=x[t.feature[node]]<=t.threshold[node]?t.left[node]:t.right[node];score+=model.learningRate*t.value[node]}
  const p=score>=0?1/(1+Math.exp(-score)):Math.exp(score)/(1+Math.exp(score));
  return {probability:p,occupied:score>0};
 }
 root.RoomSensePredict=predict;
 if(typeof module!=='undefined')module.exports=predict;
})(typeof window!=='undefined'?window:globalThis);
