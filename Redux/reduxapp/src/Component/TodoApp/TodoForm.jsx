import React, { useState } from 'react';
import {useDispatch} from 'react-redux';

function TodoForm() {
    let [input,setInput]=useState('');
    let dispatch=useDispatch();
    function addTask()
    {
        if(!input.trim()) alert("enter valud task");

        dispatch({
            type:'add',
            payload:input
        });
        setInput('')
    }
  return (
    <>
    <section className="container-fluid my-3">
        <div className="row">
            <div className="col-sm-4 m-auto">
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">To Do List</h3>
                    </div>
                    <div className="card-body">
                        <input type="text" value={input} className='form-control mb-3' onChange={(e)=>setInput(e.target.value)} />
                        <button className="btn btn-primary" onClick={addTask}>Add</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default TodoForm
