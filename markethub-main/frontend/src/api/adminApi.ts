import API from "./index";

export const adminLoginApi = async (username: string, password: string) => {
  const res = await API.post("/admin/login", { username, password });
  return res.data;
};
