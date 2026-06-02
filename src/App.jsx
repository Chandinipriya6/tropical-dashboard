import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import DestinationList from "./components/DestinationList";
import Stats from "./components/Stats";
import Discount from "./components/Discount";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <Featured />

      <DestinationList />

      <Stats />

      <Discount />

      <BookingForm />

      <Footer />
    </>
  );
}

export default App;