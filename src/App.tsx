import React, { useEffect, useState } from 'react';
import HomeView from './components/home/HomeView';
import { NavbarView } from './components/navbar/NavbarView';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NotificationContainer } from 'react-notifications';
import { NotificationManager } from 'react-notifications';
import useWebSocket, { ReadyState } from 'react-use-websocket';


import "react-tooltip/dist/react-tooltip.css";
import 'react-notifications/lib/notifications.css';

import LoginModalView from './components/auth/LoginModalView';
import RegisterModalView from './components/auth/RegisterModalView';
import FooterView from './components/footer/FooterView';
import LoadingScreenView from './components/loadingscreen/LoadingScreenView';
import ArticlesView from './components/articles/ArticlesView';
import ArticleView from './components/articles/ArticleView';
import StaffView from './components/staff/StaffView';
import CommunityView from './components/community/CommunityView';
import ShopView from './components/shop/ShopView';
import DashboardView from './components/dashboard/DashboardView';
import { AuthComposer } from './packets/AuthComposer';
import { PingComposer } from './packets/PingComposer';
import MaintenanceView from './components/maintenance/MaintenanceView';
import { WS_ENDPOINT } from './Globals';
import NotFoundView from './components/error/NotFoundView';
import PlayView from './components/play/PlayView';
import SettingsView from './components/settings/SettingsView';


const App = () => {
  const [loading, setLoading] = useState(false);
  const [account, setAccount] = useState(null);
  const [maintenance, setMaintenance] = useState(false);

  const [socketUrl] = useState(WS_ENDPOINT);
  const [messageHistory, setMessageHistory] = useState([]);

  const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, {
    onOpen: () => {

      var localStorage = window.localStorage;

      if (localStorage.getItem("met-loc") != null) {
        sendMessage(JSON.stringify(new AuthComposer(String(localStorage.getItem("met-loc")))));
      }

      setInterval(() => {
        sendMessage(JSON.stringify(new PingComposer()))
      }, 5000)
    },
    onError: () => {
      setMaintenance(true)
    },
    shouldReconnect: (closeEvent) => true,
    share: true
  }
  );

  useEffect(() => {
    if (lastMessage !== null) {
      var sessionStorage = window.sessionStorage;
      var localStorage = window.localStorage;

      var message = JSON.parse(lastMessage.data);

      if (message.type === "authResponse" && message.data !== null) {
        if (message.data === "error") {
          sessionStorage.removeItem("met-stog");
          localStorage.removeItem("met-loc");
          setAccount(null);
        }
        else setAccount(message.data)
      }

      if (message.type === "loginResponse") {
        if (message.data === "invalid credentials") NotificationManager.error("Datos inválidos, inténtalo de nuevo.", "Error");
        else if (message.data.data !== null && message.data.data === "banned") NotificationManager.error("Estas baneado hasta el " + new Date(message.data.expire).toLocaleDateString("es-ES"), "Error");
        else {
          localStorage.setItem("met-loc", message.data.sso_cms);
          setAccount(message.data);
          NotificationManager.success("Sesión iniciada correctamente.", "OK");
        }
      }

      if (message.type === "connected") {
        if (message.data === "maintenace") setMaintenance(true);
        else setLoading(true)
      }

      if (message.type === "maintenanceResponse") {
        if (message.data === "ok") {
          setMaintenance(false);
          setLoading(false);
        }
        else NotificationManager.error("Pin inválido.", "Error");
      }

      if (message.type === "registerResponse") {
        if (message.data === "invalid email") NotificationManager.error("Correo electrónico inválido.", "Error");
        else if (message.data === "invalid password") NotificationManager.error("La contraseña debe tener mas de 5 carácteres y menos de 20.", "Error");
        else if (message.data === "invalid username") NotificationManager.error("El nombre de usuario debe de ser alfanumérico y no puede contener espacios.", "Error");
        else if (message.data === "username taken") NotificationManager.error("Nombre de usuario en uso, selecciona otro.", "Error");
        else if (message.data.data !== null && message.data.data === "banned") NotificationManager.error("Estas baneado hasta el " + new Date(message.data.expire).toLocaleDateString("es-ES"), "Error");
        else {
          localStorage.setItem("met-loc", message.data.sso_cms);
          setAccount(message.data);
          NotificationManager.success("Sesión iniciada correctamente.", "OK");
        }
      }

    }
  }, [lastMessage, setMessageHistory]);

  const logout = () => {
    window.localStorage.removeItem("met-loc");
    window.sessionStorage.removeItem("met-stog");
    setAccount(null);
  }

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [])

  return (
    <div className="App">
      {maintenance ? <MaintenanceView /> : (
        <>
          {loading ? <LoadingScreenView /> : (
            <Router>
              <NotificationContainer />
              <NavbarView account={account} onLogout={() => logout()} />
              <Routes>
                <Route index path="/" element={<HomeView account={account} />} />
                <Route index path="/play" element={<PlayView account={account} />} />
                <Route index path="/articles" element={<ArticlesView />} />
                <Route index path="/article/:id/:name" element={<ArticleView account={account} />} />
                <Route index path="/staff/:type" element={<StaffView />} />
                <Route index path="/community" element={<CommunityView />} />
                <Route index path="/settings" element={<SettingsView account={account} />} />
                <Route index path="/shop" element={<ShopView />} />
                <Route index path="/dashboard" element={<DashboardView account={account} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <FooterView />
              <LoginModalView />
              <RegisterModalView />
            </Router>
          )}
        </>
      )}
    </div>
  );
}

export default App;
