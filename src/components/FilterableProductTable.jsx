import SearchBox from './SearchBox.jsx'
import ProductTable from './ProductTable.jsx'
import { useState } from 'react'


function FilterableProductTable({products}) {
  const [filterText, setFilterText] = useState('')
  const [inStockOnly, setInStockOnly] = useState(false)


  return (
    <div>
        <SearchBox filterText={filterText} inStockOnly={inStockOnly} onFilterTextChange={setFilterText} onInStockOnlyChange={setInStockOnly}/>
        <ProductTable products={products} filterText={filterText} inStockOnly={inStockOnly} />
    </div>
  )


}

export default FilterableProductTable
