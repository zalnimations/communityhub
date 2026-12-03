const AnnouncementRecord = ({announcement}) => {
    return (
        <div className="announcementRecord">
            <h3>{announcement.title}</h3>
            <div className="announcementDetails">
                <p>{announcement.poster}</p>
                <p className="announcementDate">{announcement.createdAt}</p>
                <p>{announcement.category}</p>
            </div>
            <p>{announcement.message}</p>
        </div>
    )
}

export default AnnouncementRecord