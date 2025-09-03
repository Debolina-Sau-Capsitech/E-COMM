import ProductList from "../components/ProductList"


const Home = () => {
  return (
    <div>
  <div className="p-6">
      <h1 className="text-2xl font-bold mb-4"> Featured Products : </h1>
      <div className="flex flex-wrap gap-4 mb-6">
      <ProductList/>
      
      </div>
      </div>
    </div>
  )
}

export default Home
