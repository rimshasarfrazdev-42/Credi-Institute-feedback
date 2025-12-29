import './App.css';

import { Route, Routes } from 'react-router-dom';
import { ThemeProvider, createGlobalStyle } from 'styled-components';

import { Content } from './layouts/content';
import { Footer } from './layouts/footer';
import { Header } from './layouts/header';
//import { Home } from './pages/home';
import { routePaths } from './constants/paths';
import { useThemeChooser } from './contexts/theme-chooser';
import LoginPage from './pages/auth/loginPage';
import ResetSuccessPage from './pages/auth/resetSuccessPage';
import ResetPasswordPage from './pages/auth/resetPasswordPage';
import VerifyEmailPage from './pages/auth/verifyEmailPage';
import CreateNewPasswordPage from './pages/auth/createNewPasswordPage';
import Registration from './pages/auth/registration';
import { Dashboard } from './pages/Dashboard';
import ProviderSearchAndInvitationPage from './pages/ProviderSearchAndInvitationPage';
import ProviderProfilePage from './pages/ProviderProfilePage';
import ReportsAndExportsPage from './pages/ReportsAndExportPage';
import UserManagementPage from './pages/UserManagementPage';
import NotificationsPage from './pages/NotificationsPage';
import LegalAndConsentManagementPage from './pages/LegalAndConsentManagementPage';
import AccountSettings from './pages/accountSettings';

export const GlobalStyles = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    font-family: Helvetica, Roboto, Arial, sans-serif;
    transition: all 0.50s linear;
  }
  `;
//`https://media.istockphoto.com/id/481981792/photo/empty-beer-bottle.jpg?s=612x612&w=0&k=20&c=tJykifFBqh6V9xexlwLgeuGnxjlQ0dAw6jjzHmbQG5Y=`

function App() {
  const { themeConfig } = useThemeChooser();
  return (<>
    {/* <ThemeProvider theme={themeConfig}>
      <GlobalStyles />
      <Header />
      <Content> */}
        <Routes>
          {/* <Route path={routePaths.Home} element={<Home />} /> */}
            <Route path={routePaths.Registration} element={<Registration />} />
            <Route path={routePaths.LoginPage} element={<LoginPage />} />
            <Route path={routePaths.ResetSuccessPage} element={<ResetSuccessPage />} />
            <Route path={routePaths.ResetPasswordPage} element={<ResetPasswordPage />} />
            <Route path={routePaths.VerifyEmailPage} element={<VerifyEmailPage />} />
             <Route path={routePaths.CreateNewPasswordPage} element={<CreateNewPasswordPage />} />
             <Route path={routePaths.Dashboard} element={<Dashboard />} />
             <Route path={routePaths.ProviderSearchAndInvitationPage} element={<ProviderSearchAndInvitationPage />} />
               <Route path={routePaths.ProviderProfilePage} element={<ProviderProfilePage />} />
               <Route path={routePaths.ReportsAndExportPage} element={<ReportsAndExportsPage />} />
                <Route path={routePaths.UserManagementPage} element={<UserManagementPage />} />
                  <Route path={routePaths.NotificationsPage} element={<NotificationsPage />} />
                   <Route path={routePaths.LegalAndConsentManagementPage} element={<LegalAndConsentManagementPage />} />
                    <Route path={routePaths.AccountSettings} element={<AccountSettings />} />
                  
                  
             
        </Routes>
      {/* </Content>
      <Footer />
     </ThemeProvider> */}
  </>);
}

export default App;
