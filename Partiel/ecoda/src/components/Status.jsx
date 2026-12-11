function Status({ status }) {
    let bgColor;
    if (status === "proposed") {
        status = "À faire"
        bgColor = "bg-red-50 text-red-700";
    } else if (status === "validated") {
        status = "Validé"
        bgColor = "bg-green-50 text-green-700";
    } else if (status === "to_retry") {
        status = " À retenter"
        bgColor = "bg-yellow-50 text-red-700";
    }

    if (!status) return null;

    return (
        <span className={`rounded-full px-3 py-1 text-sm ${bgColor}`}>
            Statut : {status}
        </span>
    );
}

export default Status;