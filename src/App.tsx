import {Helmet} from 'react-helmet-async';
import {useTranslation} from 'react-i18next';
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {Login} from './pages/Login';
import {Registration} from './pages/Registration';
import {Dashboard} from './pages/Dashboard';
import {ProtectedRoute} from './components/auth/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import TodoFormPage from './pages/TodoFormPage';

function App() {
  const {i18n, t} = useTranslation();

  return (
    <>
      <Helmet
        titleTemplate={`%s - ${t('app.title')}`}
        defaultTitle={t('app.title')}
        htmlAttributes={{lang: i18n.language}}
      >
        <meta name="description" content={t('app.description')} />
      </Helmet>

      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Registration />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/todo/new" element={<TodoFormPage />} />
              <Route path="/todo/:id/edit" element={<TodoFormPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
