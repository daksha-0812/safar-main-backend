import API from './config';

export const getWeather          = (city: string) => API.get(`/weather?city=${city}`);
export const getWeatherForecast  = (city: string) => API.get(`/weather/forecast?city=${city}`);
export const getForecast         = (city: string) => API.get(`/weather/forecast?city=${city}`);