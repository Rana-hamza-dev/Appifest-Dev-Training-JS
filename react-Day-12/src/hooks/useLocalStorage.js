import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {

    const [value, setValue] = useState(() => {
        const savedValue = localStorage.getItem(key);

        if (savedValue !== null) {
            return savedValue;
        } else {
            return initialValue;
        }
    });

    useEffect(() => {
        localStorage.setItem(key, value);
    }, [key, value]);

    return [value, setValue];
}

export default useLocalStorage;