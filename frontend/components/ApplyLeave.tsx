const ApplyLeave = () => {
    return (
        <main>
            <h1 className="text-xl md:text-3xl text-center font-sf-pro-semibold py-1">
                Leave Application Page
            </h1>
            <section className="grid grid-cols-2  border-t border-b dark:border-white/20 py-2 items-center md:text-lg text-sm">
                <div className="dark:text-neutral-400  mt-3 flex flex-col justify-center items-center">
                    <p className="text-center">Total Applied Leaves</p>
                    <p>6</p>
                </div>
                <div className="dark:text-green-500  mt-3 flex flex-col justify-center items-center">
                    <p className="text-center">Approved Leaves</p>
                    <p>5</p>
                </div>
                <div className="dark:text-red-600  mt-3 flex flex-col justify-center items-center">
                    <p className="text-center">Rejected Leaves</p>
                    <p>3</p>
                </div>
                <div className="dark:text-yellow-400  mt-3 flex flex-col justify-center items-center">
                    <p className="text-center">Remaining Leave for this month</p>
                    <p>2</p>
                </div>
                <div className="dark:text-mauve-300 mt-3 flex flex-col justify-center items-center">
                    <p className="text-center">Remaining Leave for this year</p>
                    <p>8</p>
                </div>
            </section>
            <div>
                <p className="text-center text-xl font-sf-pro-semibold">Applied Leaves</p>
            </div>
            <div className="grid md:grid-cols-3 grid-cols-2">
                <div>
                    <h1>Casual Leave</h1>
                    <p>2</p>    
                </div>
                <div>
                    <h1>Emergency Leave</h1>
                    <p>2</p>    
                </div>
                <div>
                    <h1>Emergency Leave</h1>
                    <p>2</p>    
                </div>
            </div>
        </main>
    )
}

export default ApplyLeave