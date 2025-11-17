import { useGlobalContext } from "./context";
import { BsFillSunFill, BsFillMoonFill } from "react-icons/bs";

const ThemeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useGlobalContext();
  return (
    <>
      <section className="toggle-container">
        <button className="dark-toggle toggle-icon" onClick={() => toggleDarkMode()}>
          {isDarkMode ? <BsFillMoonFill /> : <BsFillSunFill />}
        </button>
      </section>
    </>
  );
};

export default ThemeToggle;
