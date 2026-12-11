import "./assets/app.scss";
import Jazz from "./assets/profile.jpeg";

export default function App() {
  return (
    <>
      <header className="header-top">
        <h1>JegueHub</h1>

        <div className="jazz-div-top">
          <img id="logo" src={Jazz} alt="Logo do canal do Jazzghost" />
        </div>

        <div className="text-top-container">
          <h3>O site oficial do jegue mais amado do Brasil!</h3>
        </div>
      </header>

      <main></main>
    </>
  );
}
