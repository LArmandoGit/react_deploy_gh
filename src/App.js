import Header from './Header';
import SearchItem from './SearchItem';
import Content from './Content';
import AddItem from './AddItem';
import Footer from './Footer';
import { useState, useEffect } from 'react';
import apiRequest from './apiRequest';

function App() {
  // lista
  // const API_URL = 'http://localhost:3500/items';
  const [items, setItem] = useState([])
  const [newItem, setNewItem] = useState('')
  const [search, setSearch] = useState('')
  const [fetchError, setFetchError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {

        setItem(localStorage.getItem('items') === null ? [] : JSON.parse(localStorage.getItem('items')))
        setIsLoading(false)
        // const fetchData = async () => {
        //   try{
        //     const result = await fetch(API_URL)
        //     if(!result.ok) throw Error('Did not recieve data')
        //     const listitems = await result.json()
        //     // for(let i=0;i<listitems.length;i++){
        //     //   listitems[i].id = parseInt(listitems[i].id)
        //     // }
        //     // console.log(listitems)
        //     setItem(listitems)
        //     setFetchError(null)
        //   } catch(err) {
        //     setFetchError(err.message)
        //   } finally {
        //     setIsLoading(false)
        //   }
        // }

        // setTimeout(() => {
        //   fetchData()
        // }, 2000)
        
    }, [])

    const addItem = async (item) => {
        const id = items.length ? parseInt(items[items.length - 1].id) + 1 : 1
        const myNewItem = { id: id, checked: false, item }
        // console.log(JSON.stringify(myNewItem))

        const listItems = [...items, myNewItem]
        // for(let i=0;i<listItems.length;i++){
        //   listItems[i].id = parseInt(listItems[i].id)
        // }
        console.log(listItems)
        setItem(listItems)

        localStorage.setItem('items', JSON.stringify(listItems))

        // const postOptions = {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type' : 'application/json'
        //   },
        //   body: JSON.stringify(myNewItem)
        // }
        // const result = await apiRequest(API_URL, postOptions)
        // if(result) setFetchError(result)
    }

    const handleCheck = async (id) => {
        const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item)
        setItem(listItems)

        localStorage.setItem('items', JSON.stringify(listItems))
        // const myitem = listItems.filter((item) => item.id === id)
        // const patchOptions = {
        //   method: 'PATCH',
        //   headers: {
        //     'Content-Type' : 'application/json'
        //   },
        //   body: JSON.stringify({ checked: myitem[0].checked })
        // }

        // const requrl = `${API_URL}/${id}`
        // const result = await apiRequest(requrl, patchOptions)
        // if(result) setFetchError(result)
    }

    const handleDelete = async (id) => {
        const listItems = items.filter((item) => item.id !== id)
        setItem(listItems)

        localStorage.setItem('items', JSON.stringify(listItems))
        // const requrl = `${API_URL}/${id}`
        // const result = await apiRequest(requrl, {method: 'DELETE'})
        // if(result) setFetchError(result)
    }

    const handleSubmit = (e) => {
      e.preventDefault()
      if(!newItem) return
      addItem(newItem)
      //addItem
      setNewItem('')
      
    }

  return (
    //JSX   attribute
    <div className="App">
      <Header title="Grocery List"/>
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItem
        search={search}
        setSearch={setSearch}
      />
      <main>
        {isLoading && <p>Loading Items... </p>}
        {fetchError && <p style={{color: "red"}}>{`Error: ${fetchError}`}</p>}
        {!fetchError && !isLoading && <Content
          items={items.filter(item => ((item.item).toLowerCase()).includes(search.toLowerCase()))}
          handleCheck={handleCheck}
          handleDelete={handleDelete}
        />}
      </main>
      <Footer length={items.length}/>
    </div>
  );
}

export default App;
