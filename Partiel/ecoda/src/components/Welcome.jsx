function Welcome({ user }) {
    const firstName = user?.firstName ?? "";
    const lastName = user?.lastName ?? "";
    const fullName = [firstName, lastName].filter(Boolean).join(" ");

    return (
        <div className="flex justify-center items-center pt-8">
            <h1 className="text-3xl font-bold">Bonjour, {fullName || "Guest"}!</h1>
        </div>
    )
}

export default Welcome;