import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MasterLayout from "./layouts/MasterLayout";
import App from "./App";
import ErrorPage from "./pages/ErrorPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProtectedPage from "./pages/ProtectedPage";
import AllPosts from "./pages/AllPosts"
import AddPost from "./pages/AddPost"
import EditPost from "./pages/EditPost"
import Post from "./pages/Post"
import Home from "./pages/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MasterLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "/login",
                element: <ProtectedPage authentication={false} >
                    <LoginPage />
                </ProtectedPage>
            },
            {
                path: "/signup",
                element: <ProtectedPage authentication={false}>
                    <SignupPage />
                </ProtectedPage>
            },
            {
                path: "/all-posts",
                element: (
                    <ProtectedPage authentication>
                        <AllPosts />
                    </ProtectedPage>
                ),
            },
            {
                path: "/add-post",
                element: (
                    <ProtectedPage authentication>
                        <AddPost />
                    </ProtectedPage>
                ),
            },
            {
                path: "/edit-post/:slug",
                element: (
                    <ProtectedPage>
                        <EditPost />
                    </ProtectedPage>
                ),
            },
            {
                path: "/post/:slug",
                element: <Post />,
            },
        ]
    }
]);

export default function RouteList() {

    return <RouterProvider router={router} />
}