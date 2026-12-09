
import "./App.css";
import { About } from "./components/About";
import { Header } from "./components/Header";
import { Mapa } from "./components/Mapa";
import { Products } from "./components/Products";
import { Contacto } from "./components/Contacto";


const WHATSAPP_NUMBER = "524493877833";
function App() {
   const handleProductSelect = (product: string) => {
    const message = `Hola, me interesa obtener información y una cotización del producto: ${product}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };
  return (
    <>
      <Header/>
      <Products onSelect={handleProductSelect}/>
      <About/>
      <Mapa/>
      <Contacto />
    </>
  );
}

export default App;
