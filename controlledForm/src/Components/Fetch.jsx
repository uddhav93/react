import React, { useEffect, useState } from 'react'

function Fetch() {
    let [product, setProduct] = useState([]);
    let [filterList,setFilter]=useState([])
    let [input,setInput]=useState('');
    function change(e)
    {
        setInput(e.target.value);

        let filterData=product.filter((e)=>e.title.toLowerCase().includes(input.toLowerCase()));
        setFilter(filterData);
    }
    useEffect(() => {
        const fetchData = async () => {
            try {
                let res = await fetch('https://fakestoreapi.com/products');
                let data = await res.json();
                //console.log(data);
                setProduct(data);
                setFilter(data);
            }
            catch (err) {
                console.error(err.message);
            }
        }
        fetchData();
    }, []);
    return (
        <>
            <section className="container-fluid d-flex justify-content-center">
                <h1 className='text-center mb-4'>Welcome to Products page</h1>
                <input type="text" value={input} onChange={change} className='h-50 mt-3 ms-3' placeholder='search here' />
            </section>
            
            <section className="container-fluid">
                <div className="row">
                    {
                        filterList.map((p) => (
                            <div className="col-3" key={p.id}>
                                <div className="card">
                                    <div className="card-header">
                                        <img src={p.image} alt={p.title} className='img-fluid' />
                                        <h3 className="card-title">{p.title}</h3>
                                    </div>
                                    <div className="card-body">
                                        <h3>{p.category}</h3>
                                        <h3>{p.price}</h3>
                                        <p>{p.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
        </>
    )
}

export default Fetch
