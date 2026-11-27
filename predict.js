/* Exact inference for the exported sklearn binary RandomForestClassifier. */
(function(root){'use strict';
 function predict(model,values){
  const x=model.features.map(f=>{const n=Number(values[f]);if(!Number.isFinite(n))throw Error('All readings must be finite numbers.');return Math.fround(n)});
  if(!model.trees.length)throw Error('Missing forest trees.');
  let sum=0;
  for(const t of model.trees){let node=0;while(t.left[node]!==-1)node=x[t.feature[node]]<=t.threshold[node]?t.left[node]:t.right[node];sum+=t.value[node]}
  const p=sum/model.trees.length;
  return {probability:p,occupied:p>0.5};
 }
 root.RoomSensePredict=predict;
 if(typeof module!=='undefined')module.exports=predict;
})(typeof window!=='undefined'?window:globalThis);
