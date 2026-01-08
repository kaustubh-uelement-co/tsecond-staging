"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CountryContext = createContext();

export function CountryProvider({ children }) {
  const [country, setCountry] = useState("IN");

  useEffect(() => {
    const savedCountry = localStorage.getItem("selectedCountry") || "IN";
    setCountry(savedCountry);
  }, []);

  const changeCountry = (newCountry) => {
    setCountry(newCountry);
    localStorage.setItem("selectedCountry", newCountry);
  };

  return (
    <CountryContext.Provider value={{ country, changeCountry }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error("useCountry must be used within CountryProvider");
  }
  return context;
}
