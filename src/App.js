import { Footer, Header } from './components';
import { AllRoutes } from './routes/AllRoutes';
// import { BrowserRouter } from "react-router-dom";


function App() {
  return (
    <div className="App">
      <Header/>
      <AllRoutes />
      <Footer/>
    </div>
  );
}

export default App;