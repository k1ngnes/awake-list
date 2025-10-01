import { createBrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import SignIn from './Components/pages/SignIn.tsx';
import SignUp from './Components/pages/SignUp.tsx';
import HomePage from './Components/pages/HomePage.tsx';

export const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/signin', element: <SignIn /> },
  { path: '/signup', element: <SignUp /> },
  { path: '/projects', element: <HomePage /> },
]);
