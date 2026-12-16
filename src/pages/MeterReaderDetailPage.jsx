import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
    getMeterReader,
    addUtilityTypeToMeterReader,
    changeMeterReaderBlock,
} from "../services/meterReaderService";
import { getHouseholdsOfMeterReader } from "../services/householdService";
import { getAllUtilityTypes } from "../services/utilityTypeService";
import { getFreeBlocks } from "../services/blockService";
import { readError } from "../api/api";

export default function MeterReaderDetailPage() {
    const { id } = useParams();
    const [meterReader, setMeterReader] = useState(null);
    const [households, setHouseholds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [utilityTypes, setUtilityTypes] = useState([]);
    const [freeBlocks, setFreeBlocks] = useState([]);
    const [chosenUtilityId, setChosenUtilityId] = useState("");
    const [chosenBlockNumber, setChosenBlockNumber] = useState("");
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    useEffect(() => {
        getMeterReader(id)
            .then((response) => {
                setMeterReader(response.data);
                setError("");
                return getHouseholdsOfMeterReader(id);
            })
            .then((response) => setHouseholds(response.data))
            .catch((err) => setError(readError(err)))
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        getAllUtilityTypes()
            .then((response) => setUtilityTypes(response.data))
            .catch((err) => setError(readError(err)));
        getFreeBlocks()
            .then((response) => setFreeBlocks(response.data))
            .catch((err) => setError(readError(err)));
    }, []);

    const showMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError);
    };

    const reloadMeterReader = () => {
        getMeterReader(id).then((response) => setMeterReader(response.data));
        getFreeBlocks().then((response) => setFreeBlocks(response.data));
    };

    const handleAddUtilityType = () => {
        if (chosenUtilityId === "") {
            showMessage("Choose an utility type first", true);
            return;
        }
        addUtilityTypeToMeterReader(id, chosenUtilityId)
            .then((response) => {
                showMessage(
                    typeof response.data === "string" ? response.data : "Utility type added",
                    false
                );
                reloadMeterReader();
            })
            .catch((err) => showMessage(readError(err), true));
    };

    const handleChangeBlock = () => {
        if (chosenBlockNumber === "") {
            showMessage("Choose a block first", true);
            return;
        }
        changeMeterReaderBlock(id, chosenBlockNumber)
            .then((response) => {
                showMessage(
                    typeof response.data === "string" ? response.data : "Block changed",
                    false
                );
                reloadMeterReader();
            })
            .catch((err) => showMessage(readError(err), true));
    };

    return (
        <div>
            <h2>Meter Reader</h2>
            <p>
                <Link to="/meter-readers">Back to meter readers</Link>
            </p>
            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && meterReader && (
                <div>
                    <p>First name: {meterReader.firstName}</p>
                    <p>Last name: {meterReader.lastName}</p>
                    <p>Phone: {meterReader.phone}</p>
                    <p>
                        Block: {meterReader.block ? meterReader.block.blockNumber : "-"}
                    </p>
                    <p>
                        Utility types:{" "}
                        {meterReader.utilityTypes.map((c) => c.name).join(", ")}
                    </p>

                    <p>
                        <select
                            value={chosenUtilityId}
                            onChange={(e) => setChosenUtilityId(e.target.value)}
                        >
                            <option value="">Choose utility type</option>
                            {utilityTypes.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                        <button onClick={handleAddUtilityType}>Add utility type</button>
                    </p>

                    <p>
                        <select
                            value={chosenBlockNumber}
                            onChange={(e) => setChosenBlockNumber(e.target.value)}
                        >
                            <option value="">Choose free block</option>
                            {freeBlocks.map((b) => (
                                <option key={b.id} value={b.blockNumber}>Block {b.blockNumber}</option>
                            ))}
                        </select>
                        <button onClick={handleChangeBlock}>Change block</button>
                    </p>

                    {message && (
                        <p className={messageIsError ? "msg-error" : "msg-ok"}>{message}</p>
                    )}

                    <h3>Households of this meter reader</h3>
                    {households.length === 0 ? (
                        <p>No household yet</p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>First name</th>
                                    <th>Last name</th>
                                    <th>Unit code</th>
                                    <th>Phone</th>
                                </tr>
                            </thead>
                            <tbody>
                                {households.map((h) => (
                                    <tr key={h.id}>
                                        <td>{h.ownerFirstName}</td>
                                        <td>{h.ownerLastName}</td>
                                        <td>{h.unitCode}</td>
                                        <td>{h.phone}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}