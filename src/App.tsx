import * as React from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import CoursesListing from './pages/CoursesListing';
import Forms from './pages/Forms';
import RoomsListing from './pages/RoomsListing';
import StudentsListing from './pages/StudentsListing';

import { Login } from './pages';
import Listing from './pages/Listing';
import { auth } from './services/firebase';

const Home = React.lazy(() => import('./pages/Home'));
const FormSignUp = React.lazy(() => import('./components/forms/formSignUp'));
const FormStudent = React.lazy(() => import('./components/forms/formStudent'));
const FormRoom = React.lazy(() => import('./components/forms/formRoom'));
const FormClass = React.lazy(() => import('./components/forms/formClass'));
const FormPeriod = React.lazy(() => import('./components/forms/formPeriod'));

type PrivateRoutesProps = {
  authReady: boolean;
  user: User | null;
  children: React.ReactNode;
};

function PrivateRoutes({ authReady, user, children }: PrivateRoutesProps) {
  if (!authReady) {
    return <p>Carregando...</p>;
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function App() {
  const [user, setUser] = React.useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = React.useState(false);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/alunos" element={<Navigate to="/lista/alunos" replace />} />
        <Route path="/turmas" element={<Navigate to="/lista/turmas" replace />} />
        <Route path="/cursos" element={<Navigate to="/lista/cursos" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={
          <PrivateRoutes authReady={authReady} user={user}>
            <React.Suspense fallback={<p>Carregando...</p>}>
              <Home />
            </React.Suspense>
          </PrivateRoutes>
        } />
        <Route path="/lista" element={<Listing />}>
          <Route path="alunos" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <StudentsListing />
            </PrivateRoutes>
          } />
          <Route path="turmas" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <RoomsListing />
            </PrivateRoutes>
          } />
          <Route path="cursos" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <CoursesListing />
            </PrivateRoutes>
          } />
        </Route>
        <Route path="/cadastro" element={<Forms />}>
          <Route path="usuario" element={
            <React.Suspense fallback={<p>Carregando...</p>}>
              <FormSignUp />
            </React.Suspense>
          } />
          <Route path="aluno" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <React.Suspense fallback={<p>Carregando...</p>}>
                <FormStudent />
              </React.Suspense>
            </PrivateRoutes>
          } />
          <Route path="turma" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <React.Suspense fallback={<p>Carregando...</p>}>
                <FormRoom />
              </React.Suspense>
            </PrivateRoutes>
          } />
          <Route path="curso" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <React.Suspense fallback={<p>Carregando...</p>}>
                <FormClass />
              </React.Suspense>
            </PrivateRoutes>
          } />
          <Route path="periodo" element={
            <PrivateRoutes authReady={authReady} user={user}>
              <React.Suspense fallback={<p>Carregando...</p>}>
                <FormPeriod />
              </React.Suspense>
            </PrivateRoutes>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
