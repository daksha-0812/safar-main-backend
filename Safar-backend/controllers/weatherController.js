const axios = require('axios');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getWeather = async (req, res) => {
  try {
    const { city } = req.query;
    if (!city) return sendError(res, 400, 'city is required.');

    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const { data } = await axios.get(url);

    const weather = {
      city:        data.name,
      country:     data.sys.country,
      temperature: data.main.temp,
      feelsLike:   data.main.feels_like,
      humidity:    data.main.humidity,
      description: data.weather[0].description,
      icon:        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
      windSpeed:   data.wind.speed,
      sunrise:     new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
      sunset:      new Date(data.sys.sunset  * 1000).toLocaleTimeString(),
    };

    return sendSuccess(res, 200, 'Weather fetched.', { weather });
  } catch (error) {
    if (error.response?.status === 404) {
      return sendError(res, 404, 'City not found.');
    }
    return sendError(res, 500, error.message);
  }
};

const getWeatherForecast = async (req, res) => {
  try {
    const { city } = req.query;
    if (!city) return sendError(res, 400, 'city is required.');

    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&cnt=40`;
    const { data } = await axios.get(url);

    const grouped = {};
    data.list.forEach((item) => {
      const date = item.dt_txt.split(' ')[0];
      if (!grouped[date]) {
        grouped[date] = {
          date,
          tempMin:     item.main.temp_min,
          tempMax:     item.main.temp_max,
          description: item.weather[0].description,
          icon:        `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
          humidity:    item.main.humidity,
        };
      } else {
        grouped[date].tempMin = Math.min(grouped[date].tempMin, item.main.temp_min);
        grouped[date].tempMax = Math.max(grouped[date].tempMax, item.main.temp_max);
      }
    });

    return sendSuccess(res, 200, 'Forecast fetched.', {
      city:     data.city.name,
      country:  data.city.country,
      forecast: Object.values(grouped).slice(0, 5),
    });
  } catch (error) {
    if (error.response?.status === 404) {
      return sendError(res, 404, 'City not found.');
    }
    return sendError(res, 500, error.message);
  }
};

module.exports = { getWeather, getWeatherForecast };