import Classes from "./Header.module.css";
import mealsImage from "../../assets/Cover.png";
import HeaderCartBtn  from "./HeaderCartBtn";

function Header(props) {
  return (
    <>
      <header className={Classes.header}>
        <h1>Algorithm Meals</h1>
        <HeaderCartBtn onClick={props.onShowCart} />
      </header>
      <div className={Classes["main-image"]}>
        <img src={mealsImage} alt="Cover Image" />
      </div>
    </>
  );
};

export default Header;
