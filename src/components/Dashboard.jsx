import React, { useState } from 'react';
import { useRoom } from '../context/RoomContext';
import AddMoneyModal from './AddMoneyModal';
import SecurityModal from './SecurityModal';

const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>;

export default function Dashboard() {
    const {
        totalAdded,
        totalExpense,
        currentBalance,
        memberStats,
        notes,
        addNote,
        deleteNote,
        getCookForDate
    } = useRoom();

    const [showAddMoney, setShowAddMoney] = useState(null);
    const [noteInputs, setNoteInputs] = useState({});
    const [deleteNoteId, setDeleteNoteId] = useState(null);

    const MEMBERS = ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];

    // Cooking Logic
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Safety checks
    const safeGetCook = (d) => typeof getCookForDate === 'function' ? getCookForDate(d) : '...';
    const todaysCook = safeGetCook(today);
    const tomorrowsCook = safeGetCook(tomorrow);

    const safeTotalExpense = typeof totalExpense === 'number' ? totalExpense : 0;
    const perPersonShare = safeTotalExpense / 4;

    const handleAddNote = async (member) => {
        const text = noteInputs[member];
        if (!text) return;
        const success = await addNote(member, text);
        if (success) {
            setNoteInputs(prev => ({ ...prev, [member]: '' }));
        }
    };

    const handleDeleteNote = (id) => {
        setDeleteNoteId(id);
    };

    const confirmDeleteNote = (code, callback) => {
        deleteNote(deleteNoteId, code).then(success => {
            if (success) {
                callback(true);
                setDeleteNoteId(null);
            } else {
                callback(false, 'Invalid Code');
            }
        });
    };

    return (
        <div className="space-y-6 sm:space-y-8">
            {/* Hero / Overview Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {/* Cooking Card (Hero Highlight) - Compact Mobile */}
                <div className="md:col-span-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-lg shadow-orange-200/50 relative overflow-hidden flex flex-row justify-between items-center">
                    <div className="relative z-10 text-left">
                        <p className="text-orange-100 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-0.5 sm:mb-1">Today's Chef</p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold mb-1 leading-tight">{todaysCook}</h2>
                        <p className="text-white/90 text-xs sm:text-sm">Tomorrow: <span className="font-semibold">{tomorrowsCook}</span></p>
                    </div>
                    <div className="text-5xl sm:text-7xl opacity-90 transform translate-x-2 sm:translate-x-0">👨‍🍳</div>
                </div>

                {/* Stats Cards - Compact Mobile Grid */}
                <div className="grid grid-cols-2 gap-3 md:hidden">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-24">
                        <div>
                            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Balance</p>
                            <h3 className={`text-xl font-extrabold mt-0.5 ${currentBalance < 0 ? 'text-red-500' : 'text-gray-900'}`}>
                                ₹{currentBalance}
                            </h3>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-24">
                        <div>
                            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Expense</p>
                            <h3 className="text-xl font-extrabold text-gray-900 mt-0.5">₹{totalExpense}</h3>
                        </div>
                    </div>
                </div>

                {/* Stats Cards - Desktop (Original) */}
                <div className="hidden md:flex bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex-col justify-between h-32">
                    <div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Room Balance</p>
                        <h3 className={`text-3xl font-extrabold mt-1 ${currentBalance < 0 ? 'text-red-500' : 'text-gray-900'}`}>
                            ₹{currentBalance}
                        </h3>
                    </div>
                    {currentBalance < 0 && <span className="text-xs text-red-500 font-semibold bg-red-50 px-2 py-0.5 rounded w-fit">Negative Balance</span>}
                </div>

                <div className="hidden md:flex bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex-col justify-between h-32">
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Expense</p>
                    <h3 className="text-3xl font-extrabold text-gray-900 mt-1">₹{totalExpense}</h3>
                    <p className="text-xs text-gray-400">₹{perPersonShare.toFixed(2)} / person</p>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-24 sm:h-32 col-span-1 md:col-auto">
                    <p className="text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Total Collected</p>
                    <h3 className="text-xl sm:text-3xl font-extrabold text-green-600 mt-0.5 sm:mt-1">₹{totalAdded}</h3>
                </div>
            </section>

            {/* Members Section */}
            <section>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 px-1">Members & Notes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {MEMBERS.map(member => {
                        const stats = (memberStats && memberStats[member]) || { totalAdded: 0, personalPaid: 0 };
                        const safeNotes = Array.isArray(notes) ? notes : [];
                        const memberNotes = safeNotes.filter(n => n.member === member);

                        return (
                            <div key={member} className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-center mb-3 sm:mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm sm:text-lg font-bold text-gray-700">
                                            {member.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 text-sm sm:text-base">{member}</h4>
                                            <p className="text-[10px] sm:text-xs text-green-600 font-medium">Added: ₹{stats.totalAdded}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setShowAddMoney({ name: member })}
                                        className="bg-green-50 hover:bg-green-100 text-green-700 p-1.5 sm:p-2 rounded-full transition-colors"
                                    >
                                        <PlusIcon />
                                    </button>
                                </div>

                                {/* Notes Area */}
                                <div className="bg-gray-50 rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-gray-100">
                                    <div className="space-y-2 mb-2 sm:mb-3 max-h-32 overflow-y-auto custom-scrollbar">
                                        {memberNotes.length === 0 && <p className="text-[10px] sm:text-xs text-gray-400 italic">No notes.</p>}
                                        {memberNotes.map(note => (
                                            <div key={note.id} className="flex justify-between items-start group">
                                                <p className="text-[10px] sm:text-xs text-gray-600 leading-relaxed">{note.text}</p>
                                                <button onClick={() => handleDeleteNote(note.id)} className="text-gray-300 hover:text-red-500 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity text-xs px-1">
                                                    &times;
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={noteInputs[member] || ''}
                                            onChange={e => setNoteInputs(prev => ({ ...prev, [member]: e.target.value }))}
                                            placeholder="Add Note..."
                                            className="flex-1 bg-white text-gray-900 text-[10px] sm:text-xs px-2 sm:px-3 py-1.5 sm:py-2 rounded-md sm:rounded-lg border border-gray-200 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-all placeholder-gray-400"
                                        />
                                        <button
                                            onClick={() => handleAddNote(member)}
                                            className="text-green-600 hover:text-green-800 text-[10px] sm:text-xs font-bold px-1 sm:px-2"
                                        >
                                            ADD
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {showAddMoney && (
                <AddMoneyModal
                    member={showAddMoney}
                    onClose={() => setShowAddMoney(null)}
                />
            )}

            <SecurityModal
                isOpen={!!deleteNoteId}
                onClose={() => setDeleteNoteId(null)}
                title="Delete Note"
                message="Enter security code to delete this note."
                onConfirm={confirmDeleteNote}
            />
        </div>
    );
}
