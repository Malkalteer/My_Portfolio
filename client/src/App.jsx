import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import VisitorLayout from './components/VisitorLayout.jsx';
import { useI18n } from './i18n/I18nContext.jsx';
import VHome from './pages/visitor/Home.jsx';
import VWork from './pages/visitor/Work.jsx';
import VProject from './pages/visitor/Project.jsx';
import VServices from './pages/visitor/Services.jsx';
import VAbout from './pages/visitor/About.jsx';
import VContact from './pages/visitor/Contact.jsx';
import DevServices from './pages/DevServices.jsx';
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

// يختار الواجهة حسب الوضع / Picks the UI for the current mode
function M({ v, d }) {
  const { mode } = useI18n();
  return mode === 'dev' ? d : v;
}
// صفحات مشتركة داخل الوضع العادي / Shared pages wrapped for visitor mode
const W = ({ children }) => <M d={children} v={<div className="v-container v-page-top v-shared">{children}</div>} />;

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
    <Routes>
      <Route element={<M v={<VisitorLayout />} d={<Layout />} />}>
        <Route index element={<M v={<VHome />} d={<Home />} />} />
        <Route path="about" element={<M v={<VAbout />} d={<About />} />} />
        <Route path="services" element={<M v={<VServices />} d={<DevServices />} />} />
        <Route path="projects" element={<M v={<VWork />} d={<Projects />} />} />
        <Route path="projects/:slug" element={<M v={<VProject />} d={<ProjectDetail />} />} />
        <Route path="blog" element={<W><Blog /></W>} />
        <Route path="blog/:slug" element={<W><Post /></W>} />
        <Route path="snippets" element={<W><Snippets /></W>} />
        <Route path="contact" element={<M v={<VContact />} d={<Contact />} />} />
        <Route path="*" element={<W><NotFound /></W>} />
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
