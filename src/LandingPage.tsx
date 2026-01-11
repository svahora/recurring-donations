
import {
    Heart,
    TrendingUp,
    CreditCard,
    RefreshCcw,
    ArrowRight,
    ArrowDown,
    ShieldCheck,
    Zap,
    ChevronDown,
    CheckCircle2,
    LayoutDashboard,
    XCircle,
    RefreshCw,
    Users,
    FileText,
    Download,
    Search,
    Filter,
    Brain,
    Clock
} from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen font-sans bg-gray-50 text-slate-900">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-gold-500 via-gold-600 to-orange-600 text-white pb-32 lg:pb-48 pt-16 lg:pt-24">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
                                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                                <span className="text-sm font-medium">New: Recurring Donations</span>
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight">
                                Turn one-time donors into <span className="text-white/90 underline decoration-gold-300 underline-offset-4 decoration-4">lifetime supporters</span>.
                            </h1>
                            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                Unlock sustainable growth with recurring donations on LaunchGood. Predictable revenue, happier donors, and zero platform fees.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <button className="px-8 py-4 bg-white text-gold-600 rounded-full font-bold text-lg hover:bg-cream transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                                    Start fundraising
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                                <a href="#how-it-works" className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all inline-block text-center">
                                    How to enable recurring donations
                                </a>
                            </div>
                        </div>

                        <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
                            <div className="relative z-10 bg-white rounded-3xl p-6 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border border-white/20">
                                {/* Mock UI Card - Prayer Times */}
                                <div className="space-y-6">
                                    {/* Frequency Toggle */}
                                    <div>
                                        <h3 className="font-bold text-slate-900 mb-3 text-lg">Frequency</h3>
                                        <div className="flex bg-gray-100 rounded-full p-1">
                                            <div className="flex-1 py-2 text-center text-gray-500 font-medium">One-time</div>
                                            <div className="flex-1 py-2 text-center bg-gold-500 text-white font-bold rounded-full shadow-md">Monthly</div>
                                        </div>
                                    </div>

                                    {/* Date Selection */}
                                    <div>
                                        <h3 className="font-bold text-slate-900 mb-3 text-lg">Date</h3>
                                        <div className="flex items-center gap-3">
                                            <div className="px-4 py-2 border border-gray-200 rounded-lg bg-white flex items-center gap-2 text-slate-900 font-semibold shadow-sm">
                                                1st
                                                <ChevronDown className="w-4 h-4 text-gray-400" />
                                            </div>
                                            <span className="text-gray-500">of every month</span>
                                        </div>
                                    </div>

                                    {/* Time Selection */}
                                    <div>
                                        <h3 className="font-bold text-slate-900 mb-3 text-lg">Time</h3>
                                        <div className="flex items-center gap-6 mb-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full border-2 border-gold-500 flex items-center justify-center">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-gold-500"></div>
                                                </div>
                                                <span className="text-slate-900 font-medium">Prayer time</span>
                                            </div>
                                            <div className="flex items-center gap-2 opacity-50">
                                                <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                                                <span className="text-slate-900 font-medium">Local time</span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-5 gap-2">
                                            <div className="border-2 border-gold-500 bg-gold-50 rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer">
                                                <span className="text-2xl">🌄</span>
                                                <span className="text-xs font-bold text-gray-500">Fajr</span>
                                            </div>
                                            <div className="border border-gray-100 bg-white hover:bg-gray-50 rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer transition-colors">
                                                <span className="text-2xl">☀️</span>
                                                <span className="text-xs text-gray-500">Dhuhr</span>
                                            </div>
                                            <div className="border border-gray-100 bg-white hover:bg-gray-50 rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer transition-colors">
                                                <span className="text-2xl">🌤</span>
                                                <span className="text-xs text-gray-500">Asr</span>
                                            </div>
                                            <div className="border border-gray-100 bg-white hover:bg-gray-50 rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer transition-colors">
                                                <span className="text-2xl">🌅</span>
                                                <span className="text-xs text-gray-500">Maghrib</span>
                                            </div>
                                            <div className="border border-gray-100 bg-white hover:bg-gray-50 rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer transition-colors">
                                                <span className="text-2xl">🌠</span>
                                                <span className="text-xs text-gray-500">Isha</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gold-400/20 rounded-full blur-xl"></div>
                        </div>
                    </div>
                </div>

                {/* Wave divider */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                    <svg className="relative block w-full h-12 lg:h-24 text-gray-50" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="fill-current"></path>
                    </svg>
                </div>
            </section>

            {/* Impact Metrics Section */}
            <section className="py-20 lg:py-28 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-900">Why enable recurring?</h2>
                        <p className="text-gray-600 text-lg">Sustainable giving is the future of fundraising. See the impact for yourself.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-3xl shadow-soft text-center group hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors">
                                <TrendingUp className="w-8 h-8 text-gold-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-5xl font-extrabold text-slate-900 mb-2">3x</h3>
                            <p className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-4">Growth</p>
                            <p className="text-gray-600">Campaigns with recurring options raise 3x more annually.</p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-soft text-center group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">Best Value</div>
                            <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors">
                                <ShieldCheck className="w-8 h-8 text-gold-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-5xl font-extrabold text-slate-900 mb-2">0%</h3>
                            <p className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-4">platform fees</p>
                            <p className="text-gray-600">Keep 100% of your recurring donations. We take zero platform fees.</p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-soft text-center group hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors">
                                <Heart className="w-8 h-8 text-gold-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-5xl font-extrabold text-slate-900 mb-2">100k+</h3>
                            <p className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-4">active donors</p>
                            <p className="text-gray-600">Over 100,000 donors are giving regularly on LaunchGood.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Proposition Grid */}
            <section className="py-20 bg-cream">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
                            <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                                <Zap className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Over 10% conversion rate</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Over 10% of donors choose to give monthly instead of one-time.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
                            <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                                <RefreshCcw className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Auto credit card updater</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We automatically update card details when banks issue new ones, preventing failed donations.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
                            <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                                <CreditCard className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Smart recovery system</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Our smart recovery system intelligently captures over 30% of failed donations automatically.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Smart Recovery / Auto-Recovery Section */}
            <section className="py-20 lg:py-28 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
                        {/* Left Column - Visual Flow (Mint Green) */}
                        <div className="bg-[#effef6] lg:w-5/12 p-8 lg:p-12 relative overflow-hidden flex flex-col">
                            <div className="relative z-10 flex flex-col gap-4 max-w-sm mx-auto h-full w-full">
                                {/* Step 1: Card Expired */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100/50 relative flex-1 flex flex-col justify-center">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                                            <div className="w-6 h-6 border-2 border-red-500 rounded relative">
                                                <div className="absolute -top-2 -right-2 bg-red-500 text-[8px] text-white px-1 rounded font-bold">EXP</div>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-red-500 font-bold mb-1">Card failed</h4>
                                            <p className="text-sm text-gray-500 leading-snug">Recurring donation fails</p>
                                        </div>
                                    </div>

                                    {/* Arrow Connector */}
                                    <div className="absolute left-1/2 -bottom-5 transform -translate-x-1/2 z-20 bg-[#effef6] rounded-full p-2">
                                        <ArrowDown className="w-6 h-6 text-emerald-300" />
                                    </div>
                                </div>

                                {/* Step 2: Smart Recovery System */}
                                <div className="bg-white rounded-2xl p-6 shadow-md border-2 border-emerald-100 relative flex-1 flex flex-col justify-center">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-full border-2 border-emerald-400 flex items-center justify-center shrink-0">
                                            <Brain className="w-6 h-6 text-emerald-500" />
                                        </div>
                                        <div>
                                            <h4 className="text-emerald-600 font-bold mb-1">Smart recovery system</h4>
                                            <p className="text-sm text-gray-500 leading-snug">Strategically retries based on the error</p>
                                        </div>
                                    </div>

                                    {/* Arrow Connector */}
                                    <div className="absolute left-1/2 -bottom-5 transform -translate-x-1/2 z-20 bg-[#effef6] rounded-full p-2">
                                        <ArrowDown className="w-6 h-6 text-emerald-300" />
                                    </div>
                                </div>

                                {/* Step 3: Donation Recaptured */}
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100/50 relative flex-1 flex flex-col justify-center">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                                            <div className="relative">
                                                <span className="text-lg font-bold text-emerald-600">$</span>
                                                <div className="absolute -top-1 -right-2 bg-emerald-500 rounded-full p-[2px] border border-white">
                                                    <CheckCircle2 className="w-2 h-2 text-white" />
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-emerald-600 font-bold mb-1">Donation recaptured</h4>
                                            <p className="text-sm text-gray-500 leading-snug">LaunchGood recovers over 30% of failed donations for recurring campaigns!</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Content (White) */}
                        <div className="bg-white lg:w-7/12 p-8 lg:p-16 flex flex-col justify-center">

                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                                Smart recovery system for failed donations
                            </h2>

                            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                                Don't lose recurring donations when credit cards fail. Our smart recovery system automatically retries failed payments at strategic intervals, recapturing revenue that would otherwise be lost.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-6 mb-10">


                                <div className="bg-blue-50 rounded-2xl p-5 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                                        <span className="text-xl font-bold text-blue-600">$</span>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-extrabold text-blue-600">FREE</div>
                                        <div className="text-xs text-gray-600 font-medium">included at no extra cost</div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 border-t border-gray-100 pt-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                    </div>
                                    <span className="text-gray-600 font-medium">Timed to align with successful days</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                    </div>
                                    <span className="text-gray-600 font-medium">Fully automatic — no action needed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Auto Updater Feature Section */}
            <section className="py-20 lg:py-28 bg-emerald-50/50 overflow-hidden relative">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        {/* Visual Side */}
                        <div className="flex-1 relative w-full max-w-lg lg:max-w-none flex justify-center">
                            <div className="relative w-80 h-48 sm:w-96 sm:h-56">
                                {/* Expired Card (Back) */}
                                <div className="absolute top-0 left-0 w-full h-full bg-gray-500 rounded-2xl shadow-lg transform -rotate-6 scale-95 p-6 text-white/50 border border-gray-400">
                                    <div className="absolute top-4 left-6 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded shadow-sm">EXPIRED</div>
                                    <div className="mt-12 w-12 h-9 bg-yellow-600/50 rounded flex items-center justify-center">
                                        <div className="grid grid-cols-4 gap-1 opacity-50">
                                            {[...Array(12)].map((_, i) => <div key={i} className="w-[1px] h-[1px] bg-black/20"></div>)}
                                        </div>
                                    </div>
                                    <div className="mt-6 flex gap-3">
                                        {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-white/30"></div>)}
                                        <div className="w-2"></div>
                                        {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-white/30"></div>)}
                                        <div className="w-2"></div>
                                        {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-white/30"></div>)}
                                    </div>
                                    <div className="mt-4 text-[10px] font-mono tracking-widest uppercase">
                                        Expired<br />
                                        <span className="text-red-300 font-bold">12/24</span>
                                    </div>
                                </div>

                                {/* Update Icon */}
                                <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 z-20 bg-white rounded-full p-3 shadow-xl border border-gray-100 animate-bounce-slow">
                                    <RefreshCcw className="w-8 h-8 text-emerald-500" />
                                </div>

                                {/* Updated Card (Front) */}
                                <div className="absolute top-8 left-8 w-full h-full bg-emerald-500 rounded-2xl shadow-2xl transform rotate-3 p-6 text-white border-t border-white/20">
                                    <div className="absolute top-4 left-6 bg-white text-emerald-700 text-xs font-bold px-3 py-1 rounded shadow-sm flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3" />
                                        Updated
                                    </div>
                                    <div className="absolute top-6 right-6">
                                        <div className="w-8 h-8 opacity-80">
                                            {/* Contactless Icon Mock */}
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-2.835-2.857-4.5-3.5M15.5 17.5a5.5 5.5 0 0 0 5.5-5.5c0-3.3-1.5-6-4.5-8M12 16a3.5 3.5 0 0 0 3.5-3.5c0-2-1-3-2.5-4.5" /></svg>
                                        </div>
                                    </div>

                                    <div className="mt-12 w-12 h-9 bg-yellow-500 rounded relative overflow-hidden shadow-inner">
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                                        <div className="grid grid-cols-2 h-full">
                                            <div className="border-r border-black/10"></div>
                                            <div></div>
                                        </div>
                                        <div className="absolute inset-0 grid grid-rows-2">
                                            <div className="border-b border-black/10"></div>
                                            <div></div>
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-between items-center pr-4">
                                        <div className="flex gap-3">
                                            {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-white"></div>)}
                                            <div className="w-2"></div>
                                            {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-white"></div>)}
                                            <div className="w-2"></div>
                                            {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-white"></div>)}
                                        </div>
                                        <div className="font-mono text-lg tracking-widest text-shadow-sm">4521</div>
                                    </div>
                                    <div className="mt-5 flex justify-between items-end">
                                        <div className="text-[9px] uppercase tracking-widest opacity-90">
                                            Cardholder<br />
                                            <span className="text-sm font-bold tracking-wide">Generous Donor</span>
                                        </div>
                                        <div className="text-[9px] uppercase tracking-widest opacity-90 text-right">
                                            Valid Thru<br />
                                            <span className="text-sm font-bold tracking-wide">12/28</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Text Side */}
                        <div className="flex-1 text-center lg:text-left">
                            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-slate-900 tracking-tight">Never miss a donation</h2>
                            <p className="text-gray-600 text-lg lg:text-xl leading-relaxed mb-8">
                                Cards are automatically updated when they expire, so your recurring revenue stays consistent without you lifting a finger.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Decorative background blobs */}
                {/* Impact Metrics Section */}
                {/* ... */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-100/50 to-transparent -z-0"></div>
            </section>

            {/* Dashboard Showcase Section */}
            <section className="py-20 lg:py-28 bg-gray-50 border-y border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-900">Live donor insights</h2>
                        <p className="text-gray-600 text-lg">Monitor subscription health in real-time. See exactly which donations are active, retrying, or need attention.</p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden max-w-6xl mx-auto flex flex-col md:flex-row">
                        {/* Sidebar Mockup */}
                        <div className="w-64 bg-white border-r border-gray-100 hidden md:block p-6 flex-shrink-0">
                            <div className="mb-8 px-2">
                                <div className="font-bold text-slate-900">The Good Charity</div>
                                <div className="text-xs text-gray-400">United States · USD</div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3 px-3 py-2 text-gray-500 rounded-lg hover:bg-gray-50 cursor-pointer">
                                    <LayoutDashboard className="w-5 h-5" />
                                    <span className="font-medium">Dashboard</span>
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2 text-gold-600 bg-gold-50 rounded-lg cursor-pointer">
                                    <RefreshCcw className="w-5 h-5" />
                                    <span className="font-medium">Recurring</span>
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2 text-gray-500 rounded-lg hover:bg-gray-50 cursor-pointer">
                                    <Users className="w-5 h-5" />
                                    <span className="font-medium">Communities</span>
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2 text-gray-500 rounded-lg hover:bg-gray-50 cursor-pointer">
                                    <FileText className="w-5 h-5" />
                                    <span className="font-medium">Reports</span>
                                </div>
                            </div>
                        </div>

                        {/* Main Dashboard Area */}
                        <div className="flex-1 p-6 lg:p-10 bg-white">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                                <h3 className="text-2xl font-bold text-slate-900">Recurring Giving</h3>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 flex items-center gap-2 hover:bg-gray-50">
                                        <Download className="w-4 h-4" />
                                        Download
                                    </button>
                                </div>
                            </div>

                            {/* Filters */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input type="text" placeholder="Search by name or email" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500" />
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 flex items-center gap-2">
                                        <Filter className="w-4 h-4" />
                                        Filter
                                    </button>
                                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 flex items-center gap-2">
                                        Health: <span className="text-slate-900 font-semibold">Retrying cards</span>
                                        <ChevronDown className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider pl-4">Donor Name</th>
                                            <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</th>
                                            <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Frequency</th>
                                            <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Health</th>
                                            <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Start Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {/* Row 1 */}
                                        <tr className="group hover:bg-gray-50 transition-colors">
                                            <td className="py-4 pl-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-xl">😊</div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Yusuf Ali</div>
                                                        <div className="text-xs text-gray-400">y.ali@example.com</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 font-medium text-slate-900">$20.00 USD</td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold">Weekly</span>
                                            </td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span>
                                            </td>
                                            <td className="py-4 text-sm text-gray-500">Dec 19, 2023</td>
                                        </tr>

                                        {/* Row 2 */}
                                        <tr className="group hover:bg-gray-50 transition-colors">
                                            <td className="py-4 pl-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl">🥶</div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Fatima Hassan</div>
                                                        <div className="text-xs text-gray-400">f.hassan@example.com</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 font-medium text-slate-900">$12.00 USD</td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold">Monthly</span>
                                            </td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">Retrying</span>
                                            </td>
                                            <td className="py-4 text-sm text-gray-500">Dec 19, 2023</td>
                                        </tr>

                                        {/* Row 3 */}
                                        <tr className="group hover:bg-gray-50 transition-colors">
                                            <td className="py-4 pl-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xl">🤠</div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Omar Ibrahim</div>
                                                        <div className="text-xs text-gray-400">o.ibrahim@example.com</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 font-medium text-slate-900">$12.00 USD</td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold">Monthly</span>
                                            </td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span>
                                            </td>
                                            <td className="py-4 text-sm text-gray-500">Dec 19, 2023</td>
                                        </tr>
                                        {/* Row 4 */}
                                        <tr className="group hover:bg-gray-50 transition-colors">
                                            <td className="py-4 pl-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-xl">🌸</div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Aisha Khan</div>
                                                        <div className="text-xs text-gray-400">a.khan@example.com</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 font-medium text-slate-900">$14.00 USD</td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold">Monthly</span>
                                            </td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span>
                                            </td>
                                            <td className="py-4 text-sm text-gray-500">Dec 19, 2023</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-20 lg:py-28 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-900">Get started in seconds</h2>
                        <p className="text-gray-600">Setting up recurring donations is simple.</p>
                    </div>

                    <div className="relative">
                        {/* Timeline Line (Desktop) */}
                        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2"></div>

                        <div className="grid lg:grid-cols-3 gap-12 relative z-10">
                            {/* Step 1 */}
                            <div className="bg-white p-6 text-center">
                                <div className="w-16 h-16 bg-slate-900 text-white rounded-full text-2xl font-bold flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white relative z-10">1</div>
                                <h3 className="text-xl font-bold mb-4 text-slate-900">Campaign Settings</h3>
                                <p className="text-gray-600 mb-6">Navigate to your campaign settings dashboard.</p>
                                <div className="aspect-video bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center group hover:border-gold-400 transition-colors">
                                    <span className="text-gray-400 font-medium group-hover:text-gold-500">Insert UI Screenshot</span>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="bg-white p-6 text-center">
                                <div className="w-16 h-16 bg-slate-900 text-white rounded-full text-2xl font-bold flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white relative z-10">2</div>
                                <h3 className="text-xl font-bold mb-4 text-slate-900">Enable Recurring</h3>
                                <p className="text-gray-600 mb-6">Toggle the "Enable" recurring donations switch.</p>
                                <div className="aspect-video bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center group hover:border-gold-400 transition-colors">
                                    <span className="text-gray-400 font-medium group-hover:text-gold-500">Insert UI Screenshot</span>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="bg-white p-6 text-center">
                                <div className="w-16 h-16 bg-slate-900 text-white rounded-full text-2xl font-bold flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white relative z-10">3</div>
                                <h3 className="text-xl font-bold mb-4 text-slate-900">Share Shortlink</h3>
                                <p className="text-gray-600 mb-6">Copy and share your new recurring shortlink!</p>
                                <div className="aspect-video bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center group hover:border-gold-400 transition-colors">
                                    <span className="text-gray-400 font-medium group-hover:text-gold-500">Insert UI Screenshot</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-20 bg-slate-900 text-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-8">Ready to grow your impact by 300%?</h2>
                    <button className="px-10 py-5 bg-gold-500 text-white rounded-full font-bold text-xl hover:bg-gold-600 transition-colors shadow-lg shadow-gold-500/30">
                        Start fundraising on LaunchGood
                    </button>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
