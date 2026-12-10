import { useEffect, useState } from "react";
import {
    getAllUtilityTypes,
    createUtilityType,
    updateUtilityType,
    deleteUtilityType,
} from "../services/utilityTypeService";
import { readError } from "../api/api";

export default function UtilityTypePage() {
    const [utilityTypes, setUtilityTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    const loadUtilityTypes = () => {
        getAllUtilityTypes()
            .then((response) => {
                setUtilityTypes(response.data);
                setError("");
            })
            .catch((err) => setError(readError(err)))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadUtilityTypes();
    }, []);

    const showMessage = (text, isError = false) => {
        setMessage(text);
        setMessageIsError(isError);
    };

    const resetForm = () => {
        setName("");
        setEditingId(null);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (editingId === null) {
            createUtilityType({ name })
                .then((response) => {
                    showMessage(response.data, false);
                    resetForm();
                    loadUtilityTypes();
                })
                .catch((error) => {
                    showMessage(readError(error), true);
                });
        } else {
            updateUtilityType(editingId, { name })
                .then(() => {
                    showMessage("Utility type updated successfully", false);
                    resetForm();
                    loadUtilityTypes();
                })
                .catch((err) => showMessage(readError(err), true));
        }
    };

    const handleEdit = (utilityType) => {
        setEditingId(utilityType.id);
        setName(utilityType.name);
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this utility type?")) {
            return;
        }
        deleteUtilityType(id)
            .then((response) => {
                showMessage(response.data, false);
                loadUtilityTypes();
            })
            .catch((err) => showMessage(readError(err), true));
    };

    return (
        <div>
            <h2>Utility Types</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />
                <button type="submit">{editingId == null ? "Save" : "Update"}</button>
                {editingId !== null && (
                    <button type="button" onClick={resetForm}>Cancel</button>
                )}
            </form>

            {message && (
                <p className={messageIsError ? "msg-error" : "msg-ok"}>{message}</p>
            )}

            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && (
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {utilityTypes.map((utilityType) => (
                            <tr key={utilityType.id}>
                                <td>{utilityType.name}</td>
                                <td>
                                    <button onClick={() => handleEdit(utilityType)}>Edit</button>
                                    <button onClick={() => handleDelete(utilityType.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}


                                            

                     