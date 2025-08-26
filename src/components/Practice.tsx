import React, { useState } from 'react'

import {v7 as generateId} from "uuid"
interface Job {
    id: string|number,
    name: string,
    isComplete: boolean,
}
export default function Practice() {
    const[inputValue, setInputValue] = useState<string>("");
    const[listJob, setListJob] = useState<Job[]>([])
    
    //hàm lấy giá trị bên trong input
    const handleChangeInput = (e : React.ChangeEvent<HTMLInputElement>) => {
        //Lấy giá trrij trg ô input
        setInputValue(e.target.value)
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if(inputValue){
            //Tạo đối tượng job
            const newJob: Job  = {
                id: generateId(),
                name: inputValue,
                isComplete: false,
            };
            //Câpk nhật lại state cho list job
            setListJob([...listJob, newJob])

            localStorage.setItem("listJob", JSON.)

            setInputValue("")
        }else{
            alert("Tên công việc không được để trống")
        }
    }
  return (
    <div>
        <section className="vh-100 gradient-custom">
  <div className="container py-5 h-100">
    <div
      className="row d-flex justify-content-center align-items-center
              h-100"
    >
      <div className="col col-xl-10">
        <div className="card">
          <div className="card-body p-5">
            <h3 style={{ textAlign: "center", marginBottom: 40 }}>
              Quản lý công việc
            </h3>
            <form
                onSubmit={handleSubmit}
              className="d-flex justify-content-center
                              align-items-center mb-4"
            >
              <div className=" flex-fill">
                <input onChange={handleChangeInput} 
                 value={inputValue} type="text" id="form2" className="form-control" />
              </div>
              <button
                type="submit"
                className="btn btn-info
                                  ms-2"
              >
                Thêm
              </button>
            </form>
            {/* Tabs navs */}
            <ul className="nav nav-tabs mb-4 pb-2" id="ex1" role="tablist">
              <li className="nav-item" role="presentation">
                <a className="nav-link active">Tất cả công việc</a>
              </li>
            </ul>
            {/* Tabs navs */}
            {/* Tabs content */}
            <div className="tab-content">
              <div className="tab-pane fade show active">
                <ul className="list-group mb-0">
                    {
                        listJob.map((job: Job) =>(
                            <li
                            className="list-group-item d-flex
                                                align-items-center border-0 mb-2
                                                rounded justify-content-between"
                            style={{ backgroundColor: "#f4f6f7" }}
                        >
                            <div>
                            <input
                                className="form-check-input
                                                        me-2"
                                type="checkbox"
                                checked
                            />
                            {
                                job.isComplete ? (<s>Cras justo odio</s>) :( <span>Cras justo odio</span> )
                            }
                            
                            </div>
                            <div>
                            <a href="#!" className="text-info" title="Sửa công việc">
                                <i
                                className="fas
                                                            fa-pencil-alt
                                                            me-3"
                                />
                            </a>
                            <a
                                href="#!"
                                className="text-danger"
                                title="Xóa công việc"
                            >
                                <i
                                className="fas
                                                            fa-trash-alt"
                                />
                            </a>
                            </div>
                        </li>
                        ))
                    }
                 
                </ul>
              </div>
            </div>
            {/* Tabs content */}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}
