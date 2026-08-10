import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Patients = () => {
    const [patients, setPatients] = useState([])
    const [search, setSearch] = useState('');
    const [deBouncingSearch, setDeBouncingSearch] = useState('')
    async function fetchData() {
        try {
            let res = await axios.get('https://doc-back.onrender.com/patients');
            console.log(res.data);
            setPatients(res.data);
        }
        catch (error) {
            console.log(error);

        }
        finally {
            console.log('End it');
        }
    }
    useEffect(() => { fetchData() }, [])

    useEffect(() => {
        let trigger = setTimeout(() => {
            setDeBouncingSearch(search);
        }, 3000);
        return () => clearTimeout(trigger);
    }, [search]);

    const filterdata = patients.filter((patientinfo) => {
        return patientinfo.name.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
            patientinfo.weight.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
            patientinfo.gender.toLowerCase().includes(deBouncingSearch.toLowerCase()) ||
            patientinfo.age.toLowerCase().includes(deBouncingSearch.toLowerCase())
    })

    return (
        <div>
            <input type="text"
                placeholder="search data"
                value={search}
                onChange={(e) => { setSearch(e.target.value) }} />
            <br />
            {search}
            {
                filterdata.length === 0 ?
                    (<h1>Patient data is not available</h1>) :
                    (<div>
                        <h1>Patient information</h1>
                        <div className="row">
                            {
                                filterdata.map((v, i) => (
                                    <div key={v.id} className="col-md-4 mb-3">
                                        <div className='card border-1 shadow-lg' style={{ backgroundColor: 'rgba(191, 239, 255, 1)' }}>
                                            <div className="card-body">
                                                <div className="card-text">
                                                    <h4>Name: {v.name}</h4>
                                                    <h6>Id: {v.id}</h6>
                                                    <h6>Weight: {v.weight}</h6>
                                                    <h6>Email: {v.email}</h6>
                                                    <h6>Password: {v.password}</h6>
                                                    <h6>Gender: {v.gender}</h6>
                                                    <h6>Age: {v.age}</h6>
                                                    <h6>Disease: {v.disease}</h6>

                                                    <h6>
                                                        Doctor Details: {v.doctor?.name}, {v.doctor?.specialization}
                                                    </h6>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>)

            }
        </div>
    )
}

export default Patients
