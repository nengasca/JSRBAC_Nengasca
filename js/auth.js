
const users = [
    {
        username: "admin",
        password: "admin123",
        role: "admin"
    },
    {
        username: "staff",
        password: "staff123",
        role: "staff"
    },
    {
        username: "student",
        password: "student123",
        role: "student"
    }
];

// LOGIN
function login(username, password) {

    const user = users.find(account =>
        account.username === username &&
        account.password === password
    );

    if (!user) {
        return null;
    }

    const session = {
        username: user.username,
        role: user.role
    };

    sessionStorage.setItem("session", JSON.stringify(session));

    return session;
}

// GET CURRENT SESSION
function getSession() {

    const savedSession = sessionStorage.getItem("session");

    if (!savedSession) {
        return null;
    }

    try {
        const session = JSON.parse(savedSession);

        if (
            session &&
            typeof session.username === "string" &&
            ["admin", "staff", "student"].includes(session.role)
        ) {
            return session;
        }

    } catch (error) {
        console.error("Invalid session.");
    }

    sessionStorage.removeItem("session");
    return null;
}

// DASHBOARD REDIRECTION
function getDashboard(role) {

    const dashboards = {
        admin: "admin-dashboard.html",
        staff: "staff-dashboard.html",
        student: "student-dashboard.html"
    };

    return dashboards[role] || null;
}

// ROLE PROTECTION
function requireRole(requiredRole) {

    const session = getSession();

    if (!session) {
        window.location.replace("../index.html");
        return false;
    }

    if (session.role !== requiredRole) {

        const dashboard = getDashboard(session.role);

        if (dashboard) {
            window.location.replace(dashboard);
        }

        return false;
    }

    return true;
}

// LOGOUT
function logout() {

    sessionStorage.removeItem("session");

    window.location.replace("../index.html");
}