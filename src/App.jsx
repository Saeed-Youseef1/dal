import AppRoutes from './routes/AppRoutes';
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { AuthProvider } from './context/AuthContext';
import { ProfileProvider } from './context/ProfileContext';

function App() {

  return (
    <AuthProvider>
      <ProfileProvider>
        <AppRoutes />
      </ProfileProvider>
    </AuthProvider>
  );
}

export default App;
