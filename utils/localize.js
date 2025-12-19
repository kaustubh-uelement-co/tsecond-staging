export const defenceText = () => {
  if (typeof window === "undefined") {
    return "defense";
  }
  return localStorage.getItem("selectedCountry") === "IN"
    ? "defence"
    : "defense";
};
