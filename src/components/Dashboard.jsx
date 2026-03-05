
export const Dashboard = ({ onLogout }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 relative">
            <button
                onClick={onLogout}
                className="absolute top-8 right-8 px-4 py-2 border border-slate-300 rounded-md hover:bg-slate-100 text-slate-700 font-medium transition-colors"
            >
                Logout
            </button>
            <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
        </div>
    );
};
