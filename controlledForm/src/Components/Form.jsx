import React, { useState,useRef } from 'react'

function Form() {
    let [input, setInput] = useState('');
    let ucRef=useRef("Max");
    function handleSubmit(e)
    {
        e.preventDefault()
        console.log(ucRef.current.value);
    }
    return (
        <>
            <section className="container-fluid mt-5">
                <div className="row">
                    <div className="col-sm-6 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <h2>Controlled form</h2>
                            </div>
                            <div className="card-body">
                                <form>
                                    <input type="text" value={input} className='form-control mb-2' onChange={(e) => setInput(e.target.value)} />
                                    <button className='btn btn-primary'>Submit</button>
                                </form>
                            </div>
                            <div className="card-footer">
                                <h2>Input Value</h2>
                                <h3>{input}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='container-fluid mt-3'>
                <div className="row">
                    <div className="col-sm-6 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <h2 className="card-title">Uncontrolled Component</h2>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit}>
                                    <input type="text" className='form-control mb-2' ref={ucRef} />
                                    <button className="btn btn-primary">Submit</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Form
