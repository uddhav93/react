import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function TodoDisplay() {
    let tasks = useSelector(state => state.tasks);
    let dispatch = useDispatch();
    let [editId, setEditId] = useState(null);
    let [edit, setEdit] = useState('');
    function startEdit(task) {
        setEditId(task.id);
        setEdit(task.task)
    }
    function saveEdit(id) {
        if (!edit.trim()) return;

        dispatch({
            type: 'edit',
            payload: { id: id, task: edit }
        })
        setEditId(null);
    }
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-sm-6 m-auto">
                        <ul className="list-group ">
                            {
                                tasks.map((e) => (
                                    <li className='list-group-item d-flex gap-3 ' key={e.id}>
                                        <input type="checkbox" checked={e.isChecked}
                                            onChange={() => dispatch({ type: 'toggle', payload: e.id })} />
                                        {
                                            editId == e.id ? (
                                                <>
                                                    <input type='text' value={edit} onChange={(e) => setEdit(e.target.value)} />
                                                    <button className='btn btn-info' onClick={() => saveEdit(e.id)}>Save</button>
                                                    <button className='btn btn-warning' onClick={() => setEditId(null)}>Cancel</button>
                                                </>
                                            ) : (
                                                <>
                                                    <span style={{
                                                        textDecoration:
                                                            e.isChecked ? 'line-through' : 'none'
                                                    }}>
                                                        {e.task}
                                                    </span>
                                                    <button className='btn btn-primary' onClick={() => startEdit(e)}>Edit</button>

                                                </>
                                            )
                                        }
                                        <button className='btn btn-danger'
                                            onClick={() => dispatch({ type: 'delete', payload: e.id })}>
                                            Delete
                                        </button>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TodoDisplay
