import logo from './logo.svg';
import './App.css';
import NavBar from './NavBar';
import TextForm from './components/TextForm';


function App() {
  return (
    <>
      <NavBar />
      <div className="container">
        <TextForm heading="Enter the text to analyze bellow :" />
      </div>

    </>
  );
}

export default App;
