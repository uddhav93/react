import React, { useState } from 'react'
import product from './data/product.json'
function Product() {
    let [qty, setQty] = useState({});

    const inc = (id) => {
        setQty(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    };

    const dec = (id) => {
        setQty(prev => ({ ...prev, [id]: Math.max((prev[id] || 0) - 1, 0) }));
    };
    return (
        <>
            <section className="container-fluid mb-3 px-3">
                <h2 className='text-center my-4'>Product</h2>
                <div className="row">
                    {
                        product.slice(1, 5).map((p) => (
                            <div className="col-xl-3 col-md-6" key={p.id}>
                                <div className="card mb-3" style={{ height: 'auto',width:'auto' }}>
                                    <div className="card-header">
                                        <img src={p.imgUrl} alt={p.name} style={{ height: "200px",width:"auto", objectFit: "cover" }} />
                                        <h5 className="card-title">{p.name}</h5>
                                    </div>
                                    <div className="card-body">
                                        <p>{p.desc}</p>
                                    </div>
                                    <div className="card-footer">
                                        <div className="d-flex justify-content-center gap-3">
                                            <button className="btn btn-success" onClick={() => inc(p.id)}>+</button>
                                            <p>{qty[p.id] || 0}</p>
                                            <button className="btn btn-danger" onClick={() => dec(p.id)}>-</button>
                                        </div>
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

export default Product
