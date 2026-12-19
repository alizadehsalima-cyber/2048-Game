import Header from "./components/Header";
import Main from "./components/Main";

function App() {
  return (
    <div className="w-full">
      <div className=" w-full max-w-120 mx-auto flex items-center flex-col gap-5 font-outFit ">
        <Header />
        <Main />
      </div>
    </div>
  );
}

export default App;
