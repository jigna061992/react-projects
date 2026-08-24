import Product from './component/day3/Product'
import AddEvent from './component/day3/AddEvent'
import './index.css'
import './App.css'
import ListReander from './component/day3/ListRender'
import ReactTable from './component/day3/ReactTable'
import ConditionalRendering from './component/day3/ConditionalRendering'
import Student from './component/day3/Student'



function App(){
  return (
    <>
      <Product/> 
      <Student />
      <AddEvent />
      <ConditionalRendering  isSetName = {false} />
      <ListReander />
      {/* <ReactTable /> */}
    </>
   )
}








export default App
