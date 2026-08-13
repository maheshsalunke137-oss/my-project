import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardContent, IconButton, Typography } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

export default function History() {

    const { getHistoryOfUser } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([])
    const routeTo = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch {
                // IMPLEMENT SNACKBAR
            }
        }

        fetchHistory();
    }, [])

    let formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0")
        const year = date.getFullYear();

        return `${day}/${month}/${year}`
    }

    return (
        <div className="historyPage">
            <header className="historyHeader">
                <div className="historyTitleWrap">
                    <IconButton onClick={() => routeTo('/home')} className="homeBackButton">
                        <HomeIcon />
                    </IconButton>
                    <div>
                        <span className="eyebrow">Records</span>
                        <h2>Meeting history</h2>
                    </div>
                </div>

                <div className="historyActions">
                    <button className="outlineButton smallButton"><SearchIcon fontSize="small" /> Search</button>
                    <button className="outlineButton smallButton"><FilterListIcon fontSize="small" /> Filter</button>
                </div>
            </header>

            <section className="historySummary">
                <div className="summaryCard">
                    <span>Total meetings</span>
                    <strong>{meetings.length || 0}</strong>
                </div>
                <div className="summaryCard accent">
                    <span>Today</span>
                    <strong>{meetings.length > 0 ? 1 : 0}</strong>
                </div>
                <div className="summaryCard">
                    <span>Last checked</span>
                    <strong>Just now</strong>
                </div>
            </section>

            <section className="historyList">
                {(meetings.length !== 0) ? meetings.map((e, i) => (
                    <Card key={i} className="historyCard" variant="outlined">
                        <CardContent className="historyCardContent">
                            <div className="historyIconWrap">
                                <EventAvailableIcon />
                            </div>
                            <div className="historyMeta">
                                <Typography variant="subtitle1" className="meetingCode">Code: {e.meetingCode}</Typography>
                                <Typography color="text.secondary">Date: {formatDate(e.date)}</Typography>
                            </div>
                            <Button variant="contained" className="joinHistoryButton" onClick={() => routeTo(`/${e.meetingCode}`)}>
                                Rejoin
                            </Button>
                        </CardContent>
                    </Card>
                )) : (
                    <div className="emptyState">
                        <h3>No meeting history yet</h3>
                        <p>Your recent sessions will appear here when you join a call.</p>
                        <Button variant="contained" onClick={() => routeTo('/home')}>Back to dashboard</Button>
                    </div>
                )}
            </section>
        </div>
    )
}
