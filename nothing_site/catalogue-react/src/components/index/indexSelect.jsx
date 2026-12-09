import { useState } from "react";

const selectValues = [{
    label: "Option 1",
    value: 1,
}, {
    label: "Option 2",
    value: 2,
    default: true
}, {
    label: "Option 3",
    value: 3,
}]

function IndexSelect() {
    const [selectedValue, setSelectedValue] = useState(selectValues.find(option => option.default)?.value || selectValues[0].value);

    return (
        <section>
            <select value={selectedValue} onChange={(e) => setSelectedValue(Number(e.target.value))}>
                {selectValues.map((option) => (
                    <option key={option.value} value={option.value} selected={option.default}>
                        {option.label}
                    </option>
                ))}
            </select>
        </section>
    );
}

export default IndexSelect;