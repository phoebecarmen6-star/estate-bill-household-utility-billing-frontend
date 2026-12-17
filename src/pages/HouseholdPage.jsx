import { useEffect, useState } from "react";
import {
    getAllHouseholds,
    searchHouseholds,
    createHousehold,
    updateHousehold,
    deleteHousehold,
} from "../services/householdService";
import { readError } from "../api/api";
import { Link } from "react-router";

const  emptyForm = { ownerFirstName: "", ownerLastName: "", unitCode: "", phone: ""};

export default function HouseholdPage() {
    const [households, setHouseholds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    const loadHouseholds = () => {
        getAllHouseholds()
        .then((response) => {
            setHouseholds(response.data);
            setError("");
        })
        .catch((err) => setError(readError(err)))
        .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadHouseholds();
    }, []);

    const showMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError);
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId === null) {
            createHousehold(form)
            .then((response) => {
                showMessage(response.data, false);
                resetForm();
                loadHouseholds();
            })
            .catch((err) => showMessage(readError(err), true));
        } else {
            updateHousehold(editingId, form)
            .then(() => {
                showMessage("Household updated successfully", false);
                resetForm();
                loadHouseholds();
            })
            .catch((err) => showMessage(readError(err), true));
        }
    };

    const handleEdit = (household) => {
        setEditingId(household.id);
        setForm({
            ownerFirstName: household.ownerFirstName,
            ownerLastName: household.ownerLastName,
            unitCode: household.unitCode,
            phone: household.phone,
        });
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this household?")) {
            return;
        }
        deleteHousehold(id)
        .then((response) => {
            showMessage(response.data, false);
            loadHouseholds();
        })
        .catch((err) => showMessage(readError(err), true));
    };

    const handleSearch = () => {
        searchHouseholds(searchText)
        .then((response) => {
            setHouseholds(response.data);
            setError("");
        })
        .catch((err) => setError(readError(err)));
    };

    const handleShowAll = () => {
        setSearchText("");
        loadHouseholds();
    };
    return (
        <div>
            <h2>Households</h2>

            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                name="ownerFirstName"
                placeholder="Owner first name"
                value={form.ownerFirstName}
                onChange={handleChange}
                required
                />
                <input 
                type="text"
                name="ownerLastName"
                placeholder="Owner last name"
                value={form.ownerLastName}
                onChange={handleChange}
                required
                />
                <input
                type="text"
                name="unitCode"
                placeholder="Unit code"
                value={form.unitCode}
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
            <p>
                <input
                type="text"
                placeholder="Search by ownerLastName"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>
                <button onClick={handleShowAll}>Show all</button>
            </p>


            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && households.length === 0 && <p>No household found</p>}

            {!loading && !error && households.length > 0 && (
              <table>
                    <thead>
                        <tr>
                            <th>Owner first name</th>
                            <th>Owner last name</th>
                            <th>Unit code</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {households.map((household) => (
                            <tr key={household.id}>
                                <td>{household.ownerFirstName}</td>
                                    <td>{household.ownerLastName}</td>
                                        <td>{household.unitCode}</td>
                                            <td>{household.phone}</td>
                                        <td>
                                        <button onClick={() => handleEdit(household)}>Edit</button>
                                        <button onClick={() => handleDelete(household.id)}>Delete</button>
                                        <Link to={"/households/" + household.unitCode + "/bill-payments"}>History</Link>
                                    </td>
                                
                            </tr>
                        ))}
                    </tbody>  
                    </table>
            )}
        </div>
    );
}