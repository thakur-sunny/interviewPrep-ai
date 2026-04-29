import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { getMe, login, logout, register } from "../services/auth.api";
import { useEffect } from "react";

export function useAuth() {
  const context = useContext(AuthContext);
  const { user, loading, setUser, setLoading } = context;

  async function handleLogin({ email, password }) {
    try {
      setLoading(true);
      const data = await login({ email, password });
      setUser(data.user);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister({ username, email, password }) {
    try {
      setLoading(true);
      const data = await register({ username, email, password });
      setUser(data.user);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      const data = await logout();
      setUser(null);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleGetMe() {
    const data = await getMe();
    setUser(data.user);
    setLoading(false);
  }

  useEffect(() => {
    handleGetMe();
  }, []);

  return { user, loading, handleLogin, handleLogout, handleRegister };
}
