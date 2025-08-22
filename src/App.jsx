import { useEffect, useState } from "react"
import { useDispatch } from "react-redux";
import { authService } from "./appwrite/authService"
import { toast } from "react-toastify";
import { login, logout } from "./redux/slices/authSlice";

export default function App() {

  const [loading, setLoading] = useState();

  const dispatch = useDispatch();

  useEffect(() => {

    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))
        } else {
          dispatch(logout())
        }
      })
      .catch((err) => toast.error(err?.message))
      .finally(() => setLoading(false))

  }, []);

  return (
    <h1 className="text-3xl font-bold underline flex items-center justify-center h-screen">
      Login to read Posts
    </h1>
  )
}