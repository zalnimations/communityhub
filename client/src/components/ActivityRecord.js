const ActivityRecord = ({activity}) => {
    return (
        <div className="activityRecord">
            <h3>{activity.title}</h3>
            <div className="activityDetails">
                <p>Max slots: {activity.maxPeople}</p>
                <p>{activity.date}</p>
                <p>{activity.place}</p>
            </div>
            <p>{activity.details}</p>
        </div>
    )
}

export default ActivityRecord