import React from 'react'

function SearchBox({filterText, inStockOnly, onFilterTextChange, onInStockOnlyChange}) {
  return (
    <form className='flex flex-col justify-self-start mb-5 gap-2'>
      
      <input type="text" className='border w-50 px-2' 
      value={filterText} onChange={(e)=> onFilterTextChange(e.target.value)}
      />
      
      <label >

        <input type="checkbox" 
        checked={inStockOnly} onChange={(e)=> onInStockOnlyChange(e.target.checked)} 
        />
        
        {' '}
        Only show products in Stocks
      </label>
    </form>
  )
}

export default SearchBox
