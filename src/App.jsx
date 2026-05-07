import "./App.css";
import Customers from "./components/customers";
import Destination from "./components/destination";

import Hero from "./components/hero";
import Places from "./components/places";
import Search from "./components/search";
import Subscribe from "./components/subscribe";
import Testmonial from "./components/testmonial";
import News from './components/news'
import Footer from  "./components/footer"

function App() {
  return (
    <>
      <Hero />
      <Search />
      <Places />
      <Destination />
      <Customers />
      <Subscribe />
      <Testmonial />
      <News />
      <Footer />
    </>
  );
}

export default App;
