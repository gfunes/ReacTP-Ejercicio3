import Mensaje from "./Components/Mensaje"

function App() {
  const texto = '(from changed state)' 
  return (
    <>
      <section className="container text-center">
      <Mensaje/>
      </section>
    </>
  )
}

export default App
