import LeaveForm from "./LeaveForm"
const leaveStats = [
    {
        title: "Total Applied Leaves",
        value: 6,
        icon: "📋",
        color: "text-blue-600 dark:text-blue-400",
    },
    {
        title: "Approved Leaves",
        value: 5,
        icon: "✓",
        color: "text-emerald-600 dark:text-emerald-400",
    },
    {
        title: "Rejected Leaves",
        value: 3,
        icon: "✕",
        color: "text-red-600 dark:text-red-400",
    },
    {
        title: "Remaining This Month",
        value: 2,
        icon: "◷",
        color: "text-amber-600 dark:text-amber-400",
    },
    {
        title: "Remaining This Year",
        value: 8,
        icon: "▣",
        color: "text-violet-600 dark:text-violet-400",
    },
]

const leaveTypes = [
    { title: "Casual Leave", value: 2, color: "from-blue-500 to-cyan-500" },
    { title: "Emergency Leave", value: 2, color: "from-red-500 to-orange-500" },
    { title: "Sick Leave", value: 2, color: "from-violet-500 to-fuchsia-500" },
]

const ApplyLeave = () => {
    return (
        <main className="w-full space-y-8 pb-10">

            {/* Header */}
            <header className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 p-6 md:p-8">

                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 animate-gradient-flow" />

                <div className="relative">
                    <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                        Employee Dashboard
                    </p>

                    <h1 className="mt-2 text-2xl md:text-3xl font-sf-pro-semibold tracking-tight text-neutral-900 dark:text-white">
                        Leave Applications
                    </h1>

                    <p className="mt-2 text-sm md:text-base text-neutral-500 dark:text-neutral-400">
                        Manage your leave requests and monitor your leave balance.
                    </p>
                </div>
            </header>

            {/* Leave Statistics */}
            <section className="space-y-4">

                <div>
                    <h2 className="text-lg md:text-xl font-sf-pro-semibold text-neutral-900 dark:text-white">
                        Leave Overview
                    </h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                        Your current leave application statistics.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">

                    {leaveStats.map((stat) => (
                        <div
                            key={stat.title}
                            className="group relative overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 p-4 md:p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-red-500 to-blue-500 opacity-70 animate-gradient-flow" />

                            <div className="flex items-center justify-between gap-2">
                                <span className={`text-xl font-semibold ${stat.color}`}>
                                    {stat.icon}
                                </span>

                                <span className={`text-2xl md:text-3xl font-sf-pro-semibold tabular-nums ${stat.color}`}>
                                    {stat.value}
                                </span>
                            </div>

                            <p className="mt-4 text-xs md:text-sm font-medium leading-relaxed text-neutral-600 dark:text-neutral-400">
                                {stat.title}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Applied Leave Categories */}
            <section className="space-y-4">

                <div>
                    <h2 className="text-lg md:text-xl font-sf-pro-semibold text-neutral-900 dark:text-white">
                        Applied Leaves
                    </h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                        Breakdown of your leave applications by category.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {leaveTypes.map((leave) => (
                        <div
                            key={leave.title}
                            className="group relative overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 p-5 transition-all duration-200 hover:shadow-lg"
                        >
                            <div className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${leave.color}`} />

                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm md:text-base font-semibold text-neutral-800 dark:text-neutral-200">
                                        {leave.title}
                                    </h3>

                                    <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                                        Total applications
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800">
                                    <span className="text-xl font-bold text-neutral-900 dark:text-white tabular-nums">
                                        {leave.value}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* Leave Application Form */}
            <section className="space-y-4">

                <div>
                    <h2 className="text-lg md:text-xl font-sf-pro-semibold text-neutral-900 dark:text-white">
                        Submit a Leave Request
                    </h2>

                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                        Fill in the details below to apply for leave.
                    </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 p-4 md:p-6">
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-red-500 via-purple-500 to-blue-500" />

                    <LeaveForm />
                </div>

            </section>

        </main>
    )
}

export default ApplyLeave