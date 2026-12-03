import { useState } from "react";

const AnnouncementForm = () => {
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [category, setCategory] = useState('');
    const [poster, setPoster] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const announcement = {title, message, category, poster}

        const response = await fetch('https://api-indol-zeta-62.vercel.app/api/announcements', {
            method: 'POST',
            body: JSON.stringify(announcement),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const json = await response.json();

        if (!response.ok) {
            setError(json.error);
        }

        if (response.ok) {
            setTitle('');
            setMessage('');
            setCategory('');
            setPoster('');
            setError(null);
            console.log('new announcement added', json);
        }
    }

    return (
        <form className="announcementCreate" onSubmit={handleSubmit}>
            <h3>Create New Announcement</h3>

            <label> Title: </label>
            <input type="text" onChange={(e) => setTitle(e.target.value)} value={title} />

            <label> Message: </label>
            <input type="text" onChange={(e) => setMessage(e.target.value)} value={message} />

            <label> Category: </label>
            <select onChange={(e) => setCategory(e.target.value)} value={category}>
                <option>Event</option>
                <option>Urgent</option>
                <option>Reminder</option>
                <option>Notice</option>
                <option>Other</option>
            </select>

            <label> Poster: </label>
            <input type="text" onChange={(e) => setPoster(e.target.value)} value={poster} />

            <button type="submit">Create Announcement</button>
            {error && <p className="errorMessage">{error}</p>}
            {}
        </form>
    );
}

export default AnnouncementForm