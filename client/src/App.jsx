import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Blog from './pages/Blog.jsx';
import Post from './pages/Post.jsx';
import Snippets from './pages/Snippets.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import Loading from './components/Loading.jsx';

// لوحة التحكم تُحمّل فقط عند الحاجة / Dashboard is lazy-loaded
const AdminLayout = lazy(() => import('./admin/AdminLayout.jsx'));
const Login = lazy(() => import('./admin/Login.jsx'));
const Overview = lazy(() => import('./admin/Overview.jsx'));
const ResourceList = lazy(() => import('./admin/ResourceList.jsx'));
const ResourceEdit = lazy(() => import('./admin/ResourceEdit.jsx'));
const Messages = lazy(() => import('./admin/Messages.jsx'));
const Settings = lazy(() => import('./admin/Settings.jsx'));

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Post />} />
        <Route path="snippets" element={<Snippets />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin/login" element={<Login />} />
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route path="messages" element={<Messages />} />
        <Route path="settings" element={<Settings />} />
        <Route path=":resource" element={<ResourceList />} />
        <Route path=":resource/:id" element={<ResourceEdit />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
