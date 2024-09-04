import React, { createContext, useState, ReactNode } from "react";
import { getCookie } from "../utils/cookie";
import { AUTH_COOKIE_CONFIG } from "../constants/common";

// export interface UserProfile {
//   name: string;
//   email: string;
//   // Add other profile details as needed
// }

export interface AuthContextValues {
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
  userProfile: any | null;
  setUserProfile: React.Dispatch<React.SetStateAction<any | null>>;
}

export const AuthContextCreator = createContext<AuthContextValues>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  userProfile: null,
  setUserProfile: () => {},
});

const loginCookie = getCookie(AUTH_COOKIE_CONFIG.loggedInCookie);

interface AuthContextProviderProps {
  children: ReactNode;
}

const AuthContextProvider: React.FC<AuthContextProviderProps> = ({
  children,
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(!!loginCookie);
  const [userProfile, setUserProfile] = useState<any | null>(null);

  const values: AuthContextValues = {
    isLoggedIn,
    setIsLoggedIn,
    userProfile,
    setUserProfile,
  };

  return (
    <AuthContextCreator.Provider value={values}>
      {children}
    </AuthContextCreator.Provider>
  );
};

export default AuthContextProvider;
