import type {AxiosResponse} from 'axios';
import axios from 'axios';

import {HOST_API} from '@/config';

const axiosInstance = axios.create({
  baseURL: HOST_API,
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    return Promise.reject({
      ...error,
      message: error.response?.data?.message || 'Something went wrong',
      statusCode: error.response?.status,
    });
  }
);

export default axiosInstance;
