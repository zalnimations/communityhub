const EventRecord = ({event}) => {
    return (
        <div className="eventRecord">
            <h3>{event.title}</h3>
            <div className="eventDetails">
                <p>Max slots: {event.maxPeople}</p>
                <p>{event.date}</p>
                <p>{event.place}</p>
            </div>
            <p>{event.details}</p>
        </div>
    )
}

export default EventRecord