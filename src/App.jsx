import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RoomProvider, useRoom } from './context/RoomContext';
import Dashboard from './components/Dashboard';
import TransactionHistory from './components/TransactionHistory';
import AnalyticsView from './components/AnalyticsView';
import Schedule from './components/Schedule';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen';
import EnterCode from './components/EnterCode';

function AppContent() {
    const { loading } = useRoom();

    if (loading) {
        return <LoadingScreen />;
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="history" element={<TransactionHistory />} />
                    <Route path="analytics" element={<AnalyticsView />} />
                    <Route path="schedule" element={<Schedule />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

function App() {
    return (
        <RoomProvider>
            <AppContent />
        </RoomProvider>
    );
}

export default App;
