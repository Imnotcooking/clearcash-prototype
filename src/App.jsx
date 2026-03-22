import React, { useState } from 'react';
import { Home, Calculator, CalendarDays } from 'lucide-react';
import ClearCashHome from './components/ClearCashHome';
import SocialTradeOffCalculator from './components/SocialTradeOffCalculator';
import CampusSocialFeed from './components/CampusSocialFeed';

const navItems = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'calculator', label: 'Social Calculator', Icon: Calculator },
    { id: 'events', label: 'Campus Events', Icon: CalendarDays },
];

function App() {
    // This state acts as the "brain", keeping track of which tab is active
    const [currentView, setCurrentView] = useState('home');

    // This function decides which screen to show
    const renderView = () => {
        switch (currentView) {
            case 'home': return <ClearCashHome />;
            case 'calculator': return <SocialTradeOffCalculator />;
            case 'events': return <CampusSocialFeed />;
            default: return <ClearCashHome />;
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen flex items-center justify-center">
            {/* Responsive wrapper: 
              - On mobile: Full height (100dvh), no borders.
              - On screens > sm: 850px high, phone borders, rounded corners. 
            */}
            <div className="w-full h-[100dvh] sm:h-[850px] sm:max-w-md bg-white overflow-hidden shadow-2xl relative sm:border-4 sm:border-gray-900 sm:rounded-[3rem] flex flex-col">

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto">
                    {renderView()}
                </div>

                {/* Global Navigation Bar */}
                <nav
                    aria-label="Bottom navigation"
                    className="w-full z-50 border-t border-slate-200/70 bg-white/85 backdrop-blur-xl"
                >
                    <div className="mx-auto w-full px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
                        <div className="grid grid-cols-3 gap-2">
                            {navItems.map(({ id, label, Icon }) => {
                                const isActive = currentView === id;
                                return (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => setCurrentView(id)}
                                        className={[
                                            'flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 transition',
                                            isActive
                                                ? 'bg-slate-900 text-white shadow-sm'
                                                : 'text-slate-500 hover:bg-slate-900/5 active:bg-slate-900/10',
                                        ].join(' ')}
                                    >
                                        <Icon className="h-5 w-5" />
                                        <span className="text-[11px] font-semibold leading-none">{label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </nav>

            </div>
        </div>
    );
}

export default App;