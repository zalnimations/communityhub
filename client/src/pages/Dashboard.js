import { useEffect, useState } from "react";
import ActivityRecord from '../components/ActivityRecord';
import AnnouncementForm from '../components/AnnouncementForm';
import AnnouncementRecord from '../components/AnnouncementRecord';
import EventRecord from '../components/EventRecord';

export const Dashboard = () => {
    const [announcements, setAnnouncements] = useState(null);
    const [events, setEvents] = useState(null);
    const [activities, setActivities] = useState(null);

    useEffect(() => {
        const fetchActivities = async () => {
            const response = await fetch('https://api-indol-zeta-62.vercel.app/api/activities');
            const json = await response.json();

            if (response.ok) {
                setActivities(json);
            }
        }

        const fetchAnnouncements = async () => {
            const response = await fetch('https://api-indol-zeta-62.vercel.app/api/announcements');
            const json = await response.json();

            if (response.ok) {
                setAnnouncements(json);
            }
        }

        const fetchEvents = async () => {
            const response = await fetch('https://api-indol-zeta-62.vercel.app/api/events');
            const json = await response.json();

            if (response.ok) {
                setEvents(json);
            }
        }

        fetchActivities();
        fetchAnnouncements();
        fetchEvents();
    }, []);

    return (
        <>
            <h1>
                Dashboard
            </h1>
            <div className="dashboardContent">
                <div className="announcements">
                    <h3 className="contentTitle">Announcements</h3>
                    <AnnouncementForm />
                    {announcements && announcements.map((announcement) => 
                        <AnnouncementRecord key={announcement._id} announcement={announcement} />
                    )}
                </div>
                <div className="dashboardVertical">
                    <div className="events">
                        <h3 className="contentTitle">Events</h3>
                        {events && events.map((event) => 
                        <EventRecord key={event._id} event={event} />
                        )}
                    </div>
                    <div className="activities">
                        <h3 className="contentTitle">Activities</h3>
                        {activities && activities.map((activity) => 
                        <ActivityRecord key={activity._id} activity={activity} />
                    )}
                    </div>
                </div>
            </div>
        </>
    );
}