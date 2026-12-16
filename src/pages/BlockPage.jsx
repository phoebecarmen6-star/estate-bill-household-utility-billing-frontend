import { useEffect, useState } from "react";
import {
    getAllBlocks,
    getFreeBlocks,
    createBlock,
    updateBlock,
    deleteBlock,
} from "../services/blockService";
import { readError } from "../api/api";

const emptyForm = { blockNumber: "", name: "" };

export default function BlockPage() {
    const [blocks, setBlocks] = useState([]);
    const [showingFree, setShowingFree] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    const loadBlocks = (free) => {
        setLoading(true);
        const request = free ? getFreeBlocks() : getAllBlocks();
        request
            .then((response) => {
                setBlocks(response.data);
                setShowingFree(free);
                setError("");
            })
            .catch((err) => setError(readError(err)))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadBlocks(false);
    }, []);

    const showMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError);
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
    };

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const data = {
            blockNumber: Number(form.blockNumber),
            name: form.name,
        };

        if (editingId === null) {
            createBlock(data)
                .then((response) => {
                    showMessage(response.data, false);
                    resetForm();
                    loadBlocks(showingFree);
                })
                .catch((err) => showMessage(readError(err), true));
        } else {
            updateBlock(editingId, data)
                .then(() => {
                    showMessage("Block updated successfully", false);
                    resetForm();
                    loadBlocks(showingFree);
                })
                .catch((err) => showMessage(readError(err), true));
        }
    };

    const handleEdit = (block) => {
        setEditingId(block.id);
        setForm({ blockNumber: block.blockNumber, name: block.name });
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this block")) {
            return;
        }

        deleteBlock(id)
            .then((response) => {
                showMessage(response.data, false);
                loadBlocks(showingFree);
            })
            .catch((err) => showMessage(readError(err), true));
    };

    return (
        <div>
            <h2>Blocks</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="blockNumber"
                    placeholder="Block number"
                    value={form.blockNumber}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="name"
                    placeholder="Block name"
                    value={form.name}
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
                <button type="button" onClick={() => loadBlocks(false)}>Show All</button>
                <button type="button" onClick={() => loadBlocks(true)}>Show Free</button>
            </p>

            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && blocks.length === 0 && <p>No block found</p>}

            {!loading && !error && blocks.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Block number</th>
                            <th>Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {blocks.map((block) => (
                            <tr key={block.id}>
                                <td>{block.blockNumber}</td>
                                <td>{block.name}</td>
                                <td>
                                    <button type="button" onClick={() => handleEdit(block)}>Edit</button>
                                    <button type="button" onClick={() => handleDelete(block.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
        
