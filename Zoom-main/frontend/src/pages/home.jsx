import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupsIcon from '@mui/icons-material/Groups';
import SettingsIcon from '@mui/icons-material/Settings';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {

    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");
    const { addToUserHistory } = useContext(AuthContext);

    let handleJoinVideoCall = async () => {
        if (!meetingCode.trim()) return;
        await addToUserHistory(meetingCode)
        navigate(`/${meetingCode}`)
    }

    const handleGenerateCode = () => {
        const code = Math.random().toString(36).slice(2, 8).toUpperCase();
        setMeetingCode(code);
    }

    return (
        <div className="dashboardShell">
            <header className="dashboardHeader">
                <div className="brandWrap">
                    <div className="brandMark">A</div>
                    <div>
                        <strong>Apna Video Call</strong>
                        <small>Workspace</small>
                    </div>
                </div>

                <nav className="mainNav">
                    <button className="navChip active"><DashboardIcon fontSize="small" /> Overview</button>
                    <button className="navChip"><VideoCallIcon fontSize="small" /> Meetings</button>
                    <button className="navChip" onClick={() => navigate('/history')}><RestoreIcon fontSize="small" /> History</button>
                    <button className="navChip"><GroupsIcon fontSize="small" /> Team</button>
                    <button className="navChip"><SettingsIcon fontSize="small" /> Settings</button>
                </nav>

                <div className="headerActions">
                    <button className="outlineButton" onClick={() => navigate('/auth')}><LoginIcon fontSize="small" /> Login</button>
                    <button className="primaryButton" onClick={() => navigate('/auth')}><PersonAddAlt1Icon fontSize="small" /> Sign Up</button>
                    <button className="ghostButton" onClick={() => {
                        localStorage.removeItem("token")
                        navigate("/auth")
                    }}>Logout</button>
                </div>
            </header>

            <main className="dashboardContent">
                <section className="welcomePanel">
                    <div className="introText">
                        <span className="eyebrow">Team collaboration</span>
                        <h1>Build faster conversations with your team.</h1>
                        <p>Host secure meetings, share your screen, and keep your workspace connected in real time.</p>
                    </div>

                    <div className="joinCard">
                        <label>Meeting code</label>
                        <div className="inputRow">
                            <TextField
                                fullWidth
                                value={meetingCode}
                                onChange={e => setMeetingCode(e.target.value)}
                                id="meeting-code"
                                label="Enter meeting code"
                                variant="outlined"
                                size="small"
                            />
                            <Button className="miniAction" color="secondary" variant="contained" onClick={handleGenerateCode}>Generate</Button>
                        </div>
                        <div className="joinActions">
                            <Button className="primaryButton centerButton" variant="contained" onClick={handleJoinVideoCall}>Join meeting</Button>
                            <Button className="outlineButton centerButton" variant="outlined" onClick={() => navigate('/history')}>Open history</Button>
                        </div>
                    </div>
                </section>

                <section className="statsGrid">
                    <article className="statCard accentPink">
                        <span>Active rooms</span>
                        <strong>24</strong>
                        <small>Across 6 teams</small>
                    </article>
                    <article className="statCard accentYellow">
                        <span>Recorded calls</span>
                        <strong>48</strong>
                        <small>Updated today</small>
                    </article>
                    <article className="statCard accentPurple">
                        <span>Attendance</span>
                        <strong>92%</strong>
                        <small>Weekly average</small>
                    </article>
                </section>

                <section className="quickActions">
                    <article className="actionCard">
                        <div className="actionIcon pink"><VideoCallIcon /></div>
                        <h3>Instant Meeting</h3>
                        <p>Start one-click video calls with your team and guests.</p>
                        <button onClick={() => navigate(`/${meetingCode || 'demo-room'}`)}>Start now</button>
                    </article>

                    <article className="actionCard">
                        <div className="actionIcon yellow"><GroupsIcon /></div>
                        <h3>Team Rooms</h3>
                        <p>Manage private rooms and invite participants instantly.</p>
                        <button>Create room</button>
                    </article>

                    <article className="actionCard">
                        <div className="actionIcon purple"><SettingsIcon /></div>
                        <h3>Workspace</h3>
                        <p>Customize your controls, security, and meeting preferences.</p>
                        <button>Open settings</button>
                    </article>
                </section>
            </main>
        </div>
    )
}

export default withAuth(HomeComponent)