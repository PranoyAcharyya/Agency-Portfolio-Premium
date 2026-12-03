import { useEffect, useState } from 'react';
const format = () => new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Europe/Copenhagen',
}).format(new Date());
export function useClock() {
    const [time, setTime] = useState(format);
    useEffect(() => {
        const id = window.setInterval(() => setTime(format()), 1000);
        return () => window.clearInterval(id);
    }, []);
    return time;
}
