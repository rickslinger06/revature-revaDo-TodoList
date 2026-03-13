/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import type { SubtaskRequest } from "../../data/SubtaskRequest";
import type { SubTaskResponse } from "../../data/SubTaskRsponse";

type EditSubProps = {
    subId:number,
    currentSub: SubTaskResponse,
    onEditSubtask : (id:number,subReq:SubtaskRequest) => Promise<SubTaskResponse>;
}

function EditSubtask({subId,currentSub, onEditSubtask}:EditSubProps){   
    
    const[updatedSub, setUpdatedSub] = useState<SubtaskRequest>({

        description : currentSub.description
    })

    const handleChanges = (e : any) =>{
        setUpdatedSub({
            ...updatedSub,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e :any) => {
        e.preventDefault();
        await onEditSubtask(subId, updatedSub);

    }

    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>

                    <label className="form-label" htmlFor="">Description</label>

                    <textarea
                    className="form-control"
                    name="description"
                    value={updatedSub.description}
                    onChange={handleChanges}
                    placeholder="Enter Description"

                    
                    />
                       <button type='submit' className="btn btn-primary ">submit</button>
                    
                </form>

             
            </div>


        </>
    )
}

export default EditSubtask