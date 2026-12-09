import { useState } from "react";

import useApi from "../../composables/useApi";

function IndexSelect() {
    const { data: selectValues, loading, error } = useApi("http://localhost:3001/select");

    const [selectedValue, setSelectedValue] = useState(selectValues?.find(option => option.default)?.value || selectValues?.[0]?.value);

    return (
        <section>
            {loading && <p>Loading...</p>}
            {error && <p>Error loading select options</p>}
            {!loading && !error && (
                <select value={selectedValue} onChange={(e) => setSelectedValue(Number(e.target.value))}>
                    {selectValues?.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            )}
        </section>
    );
}

export default IndexSelect;