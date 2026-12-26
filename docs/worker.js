importScripts('engine.js');self.onmessage=e=>{try{self.postMessage({result:CostEngine.solve(e.data.project,{limit:e.data.limit})})}catch(err){self.postMessage({error:err.message})}};
