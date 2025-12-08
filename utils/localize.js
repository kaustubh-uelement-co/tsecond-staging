export const defenceText = () => {
  return localStorage.getItem("selectedCountry") === "IN"
    ? "defence"
    : "defense";
};
