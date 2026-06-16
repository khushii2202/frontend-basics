import axiosInstance from "./axiosInstance";

export const requestHandler = async <T>(
  method: string,
  url: string,
  data?: unknown,
): Promise<T> => {
  return axiosInstance({
    method,
    url,
    data,
  });
};
