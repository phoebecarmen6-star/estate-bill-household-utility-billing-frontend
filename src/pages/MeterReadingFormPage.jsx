import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { readError } from "../api/api";
import { getAllHouseholds } from "../services/householdService";
import { getAllMeterReaders } from "../services/meterReaderService";
import { createMeterReading } from "../services/meterReadingService";

export default function MeterReadingFormPage() {
    const navigate = useNavigate();
    const [households, setHouseholds] = useState([]);
    const [meterReaders, setMeterReaders] = useState([]);
    const [form, setForm] = useState({
        householdId: "",
        meterReaderId: "",
        readingDate: "",
        meterType: "",
        unitsUsed: "",
    });

    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);

    useEffect(() => {
      getAllHouseholds()
      .then((res) => setHouseholds(res.data))
      .catch((res) => { setMessage(readError(err)); setIsError(true); });
      getAllMeterReaders()
      .then((res) => setMeterReaders(res.data))
      .catch((err) => { setMessage(readError(err)); setIsError(true); });
    }, []);
    const  handleChange = (e) => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const body = {
            readingDate: form.readingDate,
            meterType: form.meterType,
            unitsUsed: Number(form.unitsUsed),
            household: { id: form.householdId },
            meterReader: { id: form.meterReaderId },
        };
        createMeterReading(body)
        .then(() => navigate("/meter-readings"))
        .catch((err) => {
            setMessage(readError(err));
            setIsError(true);
        });
    };

    return(
        <div>
            <h2>New meter reading</h2>
            {message && <p className={isError ? "msg-error" : "msg-ok"}>{message}</p>}
            <form onSubmit={handleSubmit}>
                <select name="householdId" value={form.householdId} onChange={handleChange} required>
                    <option value="">-- Household --</option>
                    {households.map((h) => (
                        <option key={h.id} value={h.id}>
                            {h.ownerFirstName} {h.ownerLastName} ({h.unitCode})  
                        </option>
                    ))}
                </select>
                <select name="meterReaderId" value={form.meterReaderId} onChange={handleChange} required>
                    <option value="">-- Meter reader --</option>
                    {meterReaders.map((m) => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>
                    ))}
                </select>
                <input type="date" name="readingDate" value={form.readingDate} onChange={handleChange} required/>
                <select name="meterType" value={form.meterType} onChange={handleChange} required>
                    <option value="">-- Meter type --</option>
                    <option value="Water">Water</option>
                    <option value="Electricity">Electricity</option>
                    <option value="Gas">Gas</option>
                </select>
                <input type="number" name="unitsUsed" placeholder="Units used" value={form.unitsUsed} onChange={handleChange} required/>
                <button type="submit">Save</button>
                <Link to="/meter-readings"> Cancel</Link>
            </form>
        </div>
    );
}