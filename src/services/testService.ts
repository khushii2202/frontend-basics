import { requestHandler } from "../api/requestHandler";
import { API_ENDPOINTS } from "../constant/endPoints";

export const getTest = async () => {
  return requestHandler<string>("GET", API_ENDPOINTS.TEST);
};
