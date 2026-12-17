import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getMeterReading } from "../services/meterReadingService";
import { createBillPayment } from "../services/billPaymentService";
import { readError } from "../api/api";

export default function MeterReadingDetailPage() {
    const { id } = useParams();
    const [meterReading, setMeterReading] = useState(null);
    const [form, setForm] = useState({ channel: "", reference: "", amountRwf: ""});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [messageIsError, setMessageIsError] = useState(false);

    useEffect(() => {
        getMeterReading(id)
            .then((response) => {
                setMeterReading(response.data);
                setError("");
                
            })
            
            .catch((err) => setError(readError(err)))
            .finally(() => setLoading(false));
    }, [id]);


    const showMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError);
    };
    
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            channel: form.channel,
            reference: form.reference,
            amountRwf: Number(form.amountRwf),
        };
        createBillPayment(id,data)
        .then((response) => {
            showMessage(response.data, false);
            setForm({ channel: "", reference: "", amountRwf: ""});
        })
        .catch((err) => showMessage(readError(err), true));
    };
 
    

    return (
        <div>
            <h2>Meter Reading</h2>
            <p>
                <Link to="/meter-readings">Back to meter readings</Link>
            </p>
            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && meterReading && (
                <div>
                    {meterReading.status === "BILLED" ? (
                        <form onSubmit={handleSubmit}>
                            <input type="text" name="channel" placeholder="Channel" value={form.channel} onChange={handleChange} required />
                            <input type="text" name="reference" placeholder="Reference" value={form.reference} onChange={handleChange} required />
                            <input type="number" name="amountRwf" placeholder="Amount (RWF)" value={form.amountRwf} onChange={handleChange} required />
                            <button type="submit">Save</button>
                        </form>
                        ) : (
                            <p>Bill payments are only for BILLED meter readings</p>
                        )}

                    <p>Reading date: {meterReading.readingDate}</p>
                    <p>Household: {meterReading.household.ownerFirstName}
                        {meterReading.household.ownerLastName} ({meterReading.household.unitCode})</p>
                            <p>Meter reader: {meterReading.meterReader.firstName}
                                {meterReading.meterReader.lastName}</p>
                                <p>Status: {meterReading.status}</p>

                    {message && (
                        <p className={messageIsError ? "msg-error" : "msg-ok"}>{message}</p>
                    )}

                    <p><Link to={"/households/" + meterReading.household.unitCode + "/bill-payments"}>See all the bill payments of this household</Link></p>
                </div>
            )}
        </div>
    );
}