import Product from './component/day3/Product'
import AddEvent from './component/day3/AddEvent'
import './index.css'
import './App.css'
import ListReander from './component/day3/ListRender'
import ReactTable from './component/day3/ReactTable'
import ConditionalRendering from './component/day3/ConditionalRendering'
import Student from './component/day3/Student'
import Counter from './component/day4/Counter'
import StudentState from './component/day4/StudentState'
import ProductQuantity from './component/day4/ProductQuantity'



function App(){
  return (
    <>
    
      {/* <Product/> 
      
      <AddEvent />
      <ConditionalRendering  isSetName = {false} />
      <ListReander /> */}
      <Counter/>

      <StudentState />
      {/* <Student /> */}
      <ProductQuantity/>
      {/* <ReactTable /> */}
    </>
   )
}








export default App
