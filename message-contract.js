const MessageTypes = {
    GET_CACHED_RESULT: 'GET_CACHED_RESULT',
    RECALCULATE: 'RECALCULATE',
    RESULT_UPDATE: 'RESULT_UPDATE'
};

const createMessage = (type, payload = {}) => ({
    type,
    payload,
    timestamp: Date.now()
});

const createGetCachedResultMessage = (functionName = 'slowFunction', params = {}) => 
    createMessage(MessageTypes.GET_CACHED_RESULT, { functionName, params });

const createRecalculateMessage = (functionName = 'slowFunction', params = {}) => 
    createMessage(MessageTypes.RECALCULATE, { functionName, params });

const createResultUpdateMessage = (functionName, result) => 
    createMessage(MessageTypes.RESULT_UPDATE, { functionName, result });
