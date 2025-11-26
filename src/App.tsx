import './components/button/button.css'
import ButtonComponent from './components/button/button'

import './components/PriceCard/PriceCard.css'
import PriceCard from './components/PriceCard/PriceCard'

import './components/List/List.css'
import ListComponent from './components/List/List'


function App() {
  
{/* Itens da ListComnponent */}
  const fruits = [
    { id: 1, name: "Maçã" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Laranja" },
    { id: 3, name: "Pera" },
  ];


  return (
    <>
      {/* Button */}
      <div>
        <ButtonComponent text="Clique aqui" />
        <ButtonComponent text="Enviar" />
        <ButtonComponent text="Cancelar" />
      </div>

      {/* Price Card */}
      <div style={{ display: "flex", gap: "20px" }}>
        <PriceCard
          title="Plano Básico"
          price="29,90"
          description="Ideal para começar."
        />

        <PriceCard
          title="Plano Pro"
          price="59,90"
          description="Para quem precisa de mais recursos."
        />

        <PriceCard
          title="Plano Premium"
          price="99,90"
          description="Tudo incluso e suporte prioritário."
        />
      </div>


      {/* ListComponent */}
      <div>
        <h2>Lista de Frutas</h2>
        <ListComponent items={fruits} />
      </div>

    </>
  )
}

export default App
