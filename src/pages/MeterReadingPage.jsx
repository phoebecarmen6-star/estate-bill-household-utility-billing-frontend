import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
    getAllMeterReadings,
    getMeterReadingsByStatus,
    changeMeterReadingStatus,
    deleteMeterReading,
} from "../services/meterReadingService";
import { readError } from "../api/api";

const statusColors = {
    RECORDED: "#d97706",
    VERIFIED: "#2563eb",
    BILLED: "#15803d",
    REJECTED: "#b91c1c"
};

const nextStatuses = {
    RECORDED: ["VERIFIED", "REJECTED"],
    VERIFIED: ["BILLED", "REJECTED"],
    BILLED: [],
    REJECTED: [],
};

export default function MeterReadingPage() {
    const [meterReadings, setMeterReadings] = useState([]);
    const [status, setStatus] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    const loadMeterReadings = () => {
        const request =
        status === "All"
        ? getAllMeterReadings()
        : getMeterReadingsByStatus(status);
        request
        .then((response) => {
            setMeterReadings(response.data);
            setError("");
        })
        .catch((err) => setError(readError(err)))
        .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadMeterReadings();
    }, [status]);

    const ShowMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError)
    };

    const handleStatusChange = (id, newStatus) => {
        changeMeterReadingStatus(id, newStatus)
        .then((response) => {
            ShowMessage(
                typeof response.data === "string" ? response.data : "Status changed",
                false
            );
            loadMeterReadings();
        })
        .catch((err) => ShowMessage(readError(err), true));
    };
    const handleDelete = (id) => {
        if (!window.confirm("Delete this meter reading?")) {
            return;
        }
        deleteMeterReading(id)
        .then((response) => {
            ShowMessage(response.data, false);
            loadMeterReadings();
        })
        .catch((err) => ShowMessage(readError(err), true))
    };
    return (
        <div>
            <h2>Meter readings</h2>
            <p>
                <Link to="/meter-readings/new">+ New meter reading</Link>
            </p>

            <p>
                <select value={status} onChange={(ev) => setStatus(ev.target.value)}>
                    <option value="All">All</option>
                    <option value="RECORDED">RECORDED</option>
                    <option value="VERIFIED">VERIFIED</option>
                    <option value="BILLED">BILLED</option>
                    <option value="REJECTED">REJECTED</option>
                </select>
            </p>

            {message && (
                <p className={messageIsError ? "msg-error" : "msg-ok"}>{message}</p>
            )}

            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && (
                <table>
                    <thead>
                        <tr>
                            <th>Reading date</th>
                            <th>Household</th>
                            <th>Meter reader</th>
                            <th>Meter type</th>
                            <th>Units used</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {meterReadings.map((e) => (
                            <tr key={e.id}>
                                <td>
                                    <Link to={"/meter-readings/" + e.id}>{e.readingDate}</Link>
                                    </td>
                                    <td>{e.household.ownerFirstName}</td>
                                    <td>{e.meterReader.firstName}</td>
                                    <td>{e.meterType}/</td>
                                    <td>{e.unitsUsed}/</td>
                                    <td style={{ color: statusColors[e.status], fontweight: "bold"}}> {e.status}
                                        </td>
                                        <td>
                                            {nextStatuses[e.status].map((s) => (
                                                <button key={s} onClick={() => handleStatusChange(e.id, s)}>
                                                    {s}
                                                </button>
                                            ))}
                                            <button onClick={() => handleDelete(e.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
