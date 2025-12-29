import { Home } from './pages/home';
import { createBrowserRouter } from 'react-router-dom';
import { routePaths } from './constants/paths';

import LoginPage from './pages/auth/loginPage'
import ResetSuccessPage from './pages/auth/resetSuccessPage';
import CreateNewPasswordPage from './pages/auth/createNewPasswordPage';
import VerifyEmailPage from './pages/auth/verifyEmailPage';
import ResetPasswordPage from './pages/auth/resetPasswordPage';
import Registration from './pages/auth/registration';
import ProviderProfilePage from './pages/ProviderProfilePage';
import UserManagementPage from './pages/UserManagementPage';
import LegalAndConsentManagementPage from './pages/LegalAndConsentManagementPage';
import AccountSettings from './pages/accountSettings';

export const routes = createBrowserRouter([
  {
    path: routePaths.Registration,
        element: <Registration />,
    children: [
      // {
      //   path: routePaths.Home,
      //   element: <Home />,
      // },
        {
        path: routePaths.Registration,
        element: <Registration />,
      },
         {
        path: routePaths.LoginPage,
        element: <LoginPage/>,
      },
         {
        path: routePaths.resetSuccessPage,
        element: <ResetSuccessPage />,
      },
         {
        path: routePaths.createNewPasswordPage,
        element: <CreateNewPasswordPage/>,
      },
         {
        path: routePaths.verifyEmailPage,
        element: <VerifyEmailPage />,
      },
          {
        path: routePaths.ResetPasswordPage,
        element: <ResetPasswordPage />,
      },
      {
        path: routePaths.Dashboard,
        element: <Dashboard />,
      },
      {
        path: routePaths.ProviderSearchAndInvitationPage,
        element: <ProviderSearchAndInvitationPage />,
      },
      {
        path: routePaths.ProviderProfilePage,
        element: <ProviderProfilePage />,
      },
        {
        path: routePaths.ReportsAndExportPage,
        element: <ReportsAndExportPage />,
      },
      ,
        {
        path: routePaths.UserManagementPage,
        element: <UserManagementPage />,
      },
       {
        path: routePaths.NotificationsPage,
        element: <NotificationsPage />,
      },
       {
        path: routePaths.LegalAndConsentManagementPage,
        element: <LegalAndConsentManagementPage />,
      },
       {
        path: routePaths.AccountSettings,
        element: <AccountSettings />,
      },
      
    ],
  },
]);
