import axiosInstance from "./axiosinstance";

export const createUser = async (data) => {
  try {
    const res = await axiosInstance.post(`/api/user/`, data);
    return res;
  } catch (error) {
    const errorMessage =
      error.response.data.message || error.message || "Create User  Error";
    console.log(errorMessage);
  }
};

export const createSession = async (data) => {
  try {
    const res = await axiosInstance.post(`/api/session/`, data);
    return res;
  } catch (error) {
    const errorMessage =
      error.response.data.message || error.message || "Create Session Error";
    console.log(errorMessage);
  }
};

export const createEvent = async (data) => {
  try {
    const res = await axiosInstance.post(`/api/event/`, data);
    return res;
  } catch (error) {
    const errorMessage =
      error.response.data.message || error.message || "Create Event Error";
    console.log(errorMessage);
  }
};

export const viewedProducts = async (userId) => {
  try {
    const res = await axiosInstance.get(`/api/viewedProducts/${userId}`);
    return res;
  } catch (error) {
    const errorMessage =
      error.response.data.message || error.message || "Create Event Error";
    console.log(errorMessage);
  }
};
