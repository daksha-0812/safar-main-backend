import API from './config';

export const generateTrip    = (data: object) => API.post('/ai/generate-trip', data);
export const getFoodRecs     = (data: object) => API.post('/ai/food', data);
export const getStayRecs     = (data: object) => API.post('/ai/stays', data);
export const getHiddenGems   = (data: object) => API.post('/ai/hidden-gems', data);
export const getPackingList  = (data: object) => API.post('/ai/packing-list', data);
export const generateStory   = (data: object) => API.post('/ai/story', data);