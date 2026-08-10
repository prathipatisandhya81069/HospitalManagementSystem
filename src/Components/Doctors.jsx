import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Doctors = () => {
    const [doctors, setDoctors] = useState([])
    const [value,setValue]=useState('');
    const [deBouncingSearch, setDeBouncingSearch] = useState('')
    async function fetchData() {
        try {
            let res = await axios.get('https://doc-back.onrender.com/doctors');
            console.log(res.data);
            setDoctors(res.data);
        }
        catch (error) {
            console.log(error);
        }
        finally {
            console.log("end it");
        }
    }
    useEffect(() => { fetchData() }, [])
     useEffect(() => {
            let trigger = setTimeout(() => {
                setDeBouncingSearch(value);
            }, 3000);
            return () => clearTimeout(trigger);
        }, [value]);
    const filterData=doctors.filter((infodata)=>{
        return infodata.name.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
        infodata.age.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
        infodata.salary.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
        infodata.gender.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
        infodata.specialization.toLowerCase().includes(deBouncingSearch.toLowerCase());

    })
    return (
        <div>
            <input type="text" placeholder="Enter" onChange={(e)=>setValue(e.target.value)} />
            <br />
            {value}
            {doctors.length === 0 ?
                (
                    <h1>No Doctors data</h1>
                ) : (

                    <div>
                        <h1>Doctors list</h1>
                        <div className="row">
                            {filterData.map((v) => (
                                <div className="col-md-4 mb-3" key={v.id}>
                                    <div className="card border-1 shadow-lg" style={{ backgroundColor: 'rgba(0, 0, 255, 0.5)' }}>
                                        <div className="card-body">
                                            <div className="card-text fw-semibold">
                                                <p>Name: {v.name}</p>
                                                <p>Salary: {v.salary}</p>
                                                <p>Gender: {v.gender}</p>
                                                <p>Age: {v.age}</p>
                                                <p>Specialization: {v.specialization}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                )}
        </div>
    )
}

export default Doctors
