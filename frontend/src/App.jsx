import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { Admin } from "./pages/Admin.jsx";
import { Auth } from "./pages/Auth.jsx";
import { CreatePost } from "./pages/CreatePost.jsx";
import { Home } from "./pages/Home.jsx";
import { PostDetail } from "./pages/PostDetail.jsx";
import { Profile } from "./pages/Profile.jsx";
import { Settings } from "./pages/Settings.jsx";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
          <Route path="/posts/:slug" element={<PostDetail />} />
          <Route path="/u/:username" element={<Profile />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/new" element={<CreatePost />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          <Route element={<ProtectedRoute admin />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
