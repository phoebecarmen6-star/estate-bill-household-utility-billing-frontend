import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
    getAllMeterReaders,
    
    createMeterReader,
    updateMeterReader,
    deleteMeterReader,
} from "../services/meterReaderService";
import { readError } from "../api/api";

const  emptyForm = { firstName: "", lastName: "",  phone: ""};

export default function meterReaderPage() {
    const [meterReaders, setMeterReaders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    const loadMeterReaders = () => {
        getAllMeterReaders()
        .then((response) => {
            setMeterReaders(response.data);
            setError("");
        })
        .catch((err) => setError(readError(err)))
        .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadMeterReaders();
    }, []);

    const showMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError);
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId === null) {
            createMeterReader(form)
            .then((response) => {
                showMessage(response.data, false);
                resetForm();
                loadMeterReaders();
            })
            .catch((err) => showMessage(readError(err), true));
        } else {
            updateMeterReader(editingId, form)
            .then(() => {
                showMessage("Meter reader updated successfully", false);
                resetForm();
                loadMeterReaders();
            })
            .catch((err) => showMessage(readError(err), true));
        }
    };

    const handleEdit = (meterReader) => {
        setEditingId(meterReader.id);
        setForm({
            firstName: meterReader.firstName,
            lastName: meterReader.lastName,
            phone: meterReader.phone,
        });
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this meter reader?")) {
            return;
        }
        deleteMeterReader(id)
        .then((response) => {
            showMessage(response.data, false);
            loadMeterReaders();
        })
        .catch((err) => showMessage(readError(err), true));
    };

    
    
    return (
        <div>
            <h2>Meter readers</h2>

            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                name="firstName"
                placeholder="First name"
                value={form.firstName}
                onChange={handleChange}
                required
                />
                <input 
                type="text"
                name="lastName"
                placeholder="Last name"
                value={form.lastName}
                onChange={handleChange}
                required
                />
                
                <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                required
                />
                <button type="submit">{editingId === null ? "Save" : "Update"}</button>
                {editingId !== null && (
                    <button type="button" onClick={resetForm}>Cancel</button>
                )}
            </form>

            {message && (
                <p className={messageIsError ? "msg-error" : "msg-ok"}>{message}</p>
            )}
           


            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && meterReaders.length === 0 && <p></p>}

            {!loading && !error && meterReaders.length > 0 && (
              <table>
                    <thead>
                        <tr>
                            <th>First name</th>
                            <th>Last name</th>
                            <th>Phone</th>
                            <th>Block</th>
                            <th>Utility types</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {meterReaders.map((meterReader) => (
                            <tr key={meterReader.id}>
                                <td><Link to={"/meter-readers/" + meterReader.id}>{meterReader.firstName}</Link></td>
                                <td>{meterReader.lastName}</td>
                                    <td>{meterReader.phone}</td>
                                        <td>{meterReader.block ? meterReader.block.blockNumber : "-"}</td>
                                            <td>{meterReader.utilityTypes.map((c) => c.name).join(", ")}</td>
                                        <td>
                                        <button onClick={() => handleEdit(meterReader)}>Edit</button>
                                        <button onClick={() => handleDelete(meterReader.id)}>Delete</button>
                                    </td>
                                
                            </tr>
                        ))}
                    </tbody>  
                    </table>
            )}
        </div>
    );
}