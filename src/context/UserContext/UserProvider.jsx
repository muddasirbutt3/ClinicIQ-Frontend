import React, { useContext, useEffect, useState } from "react";
import UserContext from "./UserContext";
import { refreshToken, setAccessToken } from "../../services/Api";

function UserProvider({ children }) {
  const [user, setUser] = useState();
  const [auth, setAuth] = useState(() => {
    const data = localStorage.getItem("auth");
    return data ? JSON.parse(data) : { isLogin: false, role: "notSet" };
  });
  function setLogin() {
    setAuth({ isLogin: true, role: "user" });
    localStorage.setItem(
      "auth",
      JSON.stringify({ isLogin: true, role: "user" }),
    );
  }
  async function initalFetch() {
    try {
      const response = await refreshToken();
      console.log(response.data);
      setUser(response.data.data.user);
      setAccessToken(response.data.data.user);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    initalFetch();
  }, []);
  return (
    <UserContext.Provider value={{ user, setUser, setLogin, auth }}>
      {children}
    </UserContext.Provider>
  );
}
export const useUserContext = () => useContext(UserContext);

export default UserProvider;
