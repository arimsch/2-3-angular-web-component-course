importScripts('./message-contract.js');

const slowFunction = (timeout = 3000) => {
  let start = performance.now();
  let x = 0;
  let i = 0;
  do {
    i += 1;
    x += (Math.random() - 0.5) * i;
  } while(performance.now() - start < timeout);
  console.log('end', x);
  return {
    result: x,
    duration: performance.now() - start
  };
}

const cache = {
    result: null
};
 
const recalculate = (timeout) => {
    cache.result = slowFunction(timeout);
    return cache.result;
}
 
const getCachedResult = (timeout) => {
    const cachedResult = cache.result;
    if (cachedResult) {
        return cachedResult;
    } else {
        return recalculate(timeout);
    }
}
 
const broadcast = async (msg) => {
    const clients = await self.clients.matchAll();
    for (const client of clients) {
        client.postMessage(msg);
    }
}

self.addEventListener('activate', async (evt) => {
    console.log('activate', evt);
   evt.waitUntil(self.clients.claim());
});
 
self.addEventListener('message', async (evt) => {
    const { type, payload } = evt.data;
    
    switch (type) {
        case MessageTypes.GET_CACHED_RESULT:
            const cachedResult = getCachedResult(payload.params.timeout || 3000);
            await broadcast(createResultUpdateMessage(payload.functionName, cachedResult));
            break;
            
        case MessageTypes.RECALCULATE:
            const newResult = recalculate(payload.params.timeout || 3000);
            await broadcast(createResultUpdateMessage(payload.functionName, newResult));
            break;
            
        default:
            console.warn('Unknown message type:', type);
    }
});

