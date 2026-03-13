/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import type { SubtaskRequest } from '../../data/SubtaskRequest';
import type { SubTaskResponse } from '../../data/SubTaskRsponse';


type AddSubProps = {
    todoId: number,
    onAddSubtask: (todoId:number,form: SubtaskRequest) => Promise<SubTaskResponse>;
}

function AddSubtask({onAddSubtask, todoId}:AddSubProps) {
    const[newSub,setNewSub] = useState<SubtaskRequest>({

    description: "",

    });

    const handleChanges = (e:any) => {
        setNewSub({
            ...newSub,
            [e.target.name]:e.target.value
        });
    }

    const handleSubmit = (e:any) => {
        e.preventDefault();
        onAddSubtask(todoId, newSub);
    }


  return (
<>
    <div>
    <p className="text-center container">Add New Subtask</p>
<div >

    <div >
        <form onSubmit={handleSubmit}>

            <textarea
            
            className="form-control mb-3"
            name="description"
            placeholder="Enter description"
            value={newSub.description}
            onChange={handleChanges}
           
            />

            <button className='btn btn-primary mb-3' type='submit'>add</button>
        </form>



    </div>
      </div>
        </div>
</>
  )
}

export default AddSubtask
