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
  formDate: any | null;
  setFormDate: React.Dispatch<React.SetStateAction<any | null>>;
  toDate: any | null;
  setToDate: React.Dispatch<React.SetStateAction<any | null>>;
  globalClient: any | null;
  setGlobalClient: React.Dispatch<React.SetStateAction<any | null>>;
  globalWorkstation: any | null;
  setGlobalWorkstation: React.Dispatch<React.SetStateAction<any | null>>;
  globalCompany: any | null;
  setGlobalCompany: React.Dispatch<React.SetStateAction<any | null>>;
  selectedMonth: any | null;
  setSelectedMonth: React.Dispatch<React.SetStateAction<any | null>>;
}

export const AuthContextCreator = createContext<AuthContextValues>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  userProfile: null,
  setUserProfile: () => {},
  formDate: null,
  setFormDate: () => {},
  toDate: null,
  setToDate: () => {},
  globalClient: null,
  setGlobalClient: () => {},
  globalWorkstation: null,
  setGlobalWorkstation: () => {},
  globalCompany: null,
  setGlobalCompany: () => {},
  selectedMonth: null,
  setSelectedMonth: () => {},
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
  const [formDate, setFormDate] = useState<any | null>(null);
  const [toDate, setToDate] = useState<any | null>(null);
  const [globalClient, setGlobalClient] = useState<any | null>(null);
  const [globalWorkstation, setGlobalWorkstation] = useState<any | null>(null);
  const [globalCompany, setGlobalCompany] = useState<any | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<any | null>(null);

  const values: AuthContextValues = {
    isLoggedIn,
    setIsLoggedIn,
    userProfile,
    setUserProfile,
    formDate,
    setFormDate,
    toDate,
    setToDate,
    globalClient,
    setGlobalClient,
    globalWorkstation,
    setGlobalWorkstation,
    globalCompany,
    setGlobalCompany,
    selectedMonth,
    setSelectedMonth,
  };

  return (
    <AuthContextCreator.Provider value={values}>
      {children}
    </AuthContextCreator.Provider>
  );
};

export default AuthContextProvider;
