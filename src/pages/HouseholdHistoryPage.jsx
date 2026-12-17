import { useEffect, useState } from "react";

import { Link, useParams } from "react-router";
import { getBillPaymentsOfHousehold, deleteBillPayment } from "../services/billPaymentService";
import { readError } from "../api/api";

export default function HouseholdHistoryPage() {
    const { unitCode } = useParams();
    const [payments, setPayments] = useState ([]);
    const [ loading, setLoading] = useState(true);
    const [ error, setError] = useState("");
    const [ message, setMessage] = useState("");
    const [ messageIsError, setMessageIsError] = useState(false);


    const loadPayments = () => {
        getBillPaymentsOfHousehold(unitCode)
         .then((response) => {
            setPayments(response.data);
            setError("");
         })
         .catch((err) => setError(readError(err)))
         .finally(() => setLoading(false));
    };

    useEffect(() => {
      loadPayments();
    }, [unitCode]);

    const showMessage = (text, isError) => {
        setMessage(text);
        setMessageIsError(isError);
    };

    const handleDelete = (paymentId) => {
        if (!window.confirm("Delete this bill payment ?")) {
            return;
        }
        deleteBillPayment(paymentId)
        .then((response) => {
            showMessage(response.data, false);
            loadPayments();
        })
        .catch((err) => showMessage(readError(err), true));
    };
    return (
        <div>
            <h2>Bill payments of household {unitCode}</h2>
            <p>
                <Link to="/households">Back to Household</Link>
            </p>

            {message && (
                <p className={messageIsError ? "msg-error" : "msg-ok"}>{message}</p>
            )}

            {loading && <p>Loading...</p>}
            {error && <p className="msg-error">{error}</p>}

            {!loading && !error && payments.length === 0 && <p>No bill payment yet</p>}

            {!loading && !error && payments.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Paid date</th>
                            <th>Channel</th>
                            <th>Reference</th>
                            <th>Amount (RWF)</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((p) => (
                            <tr key={p.id}>
                                <td>{p.paidDate}</td>
                                <td>{p.channel}</td>
                                <td>{p.reference}</td>
                                <td>{p.amountRwf}</td>
                                <td>
                                    <button onClick={() => handleDelete(p.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            )}
        </div>
    );
}