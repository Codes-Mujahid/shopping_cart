import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import Cart from './components/Cart'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import OrderPage from './components/OrderPage';
const App = () => {
  const {products}= useContext(AppContext)
  return (
    // rendering products
    <div className='py-8 px-8 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <h1 className='text-2xl md:text-3xl font-medium'>ALL PRODUCTS</h1>
      <div className='grid sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-10'>
        {products.map((el)=> (
          <Cart key={el._id} product={el} />
        ))}
      </div>
    
    {/* delevery options */}
      <OrderPage/>



      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  )
}

export default App