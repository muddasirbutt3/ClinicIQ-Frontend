import axios from "axios";

const Api = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL,
  withCredentials: true,
});
const RefreshApi = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL,
  withCredentials: true,
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};
export const getAccessToken = () => {
  return accessToken;
};

Api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

export const refreshToken = () => Api.post(`/auth/refresh-token`);

export const authSignUp = (body) => Api.post(`/auth/signup`, body);
export const authLogIn = (body) => Api.post(`/auth/login`, body);
export const requestReset = (body) => Api.post(`/auth/request-reset`, body);
export const resetPassword = (body) => Api.post(`/auth/reset-password`, body);
// export const authLogIn = (body) => Api.post(`/auth/login`, body);

export const searchUsers = (query) => Api.get(`/user/search?q=${query}`);

RefreshApi.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 403) {
      localStorage.setItem(
        "auth",
        JSON.stringify({ isLogin: false, role: "notSet" }),
      );
    }
    return Promise.reject(error);
  },
);
Api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== "/refresh-token"
    ) {
      originalRequest._retry = true;
      const newToken = await RefreshToken.post("/refresh-token");
      accessToken = newToken.data.token;
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return Api(originalRequest);
    }
    return Promise.reject(error);
  },
);

export default Api;
