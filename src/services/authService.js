const API_URL = "http://localhost:8080/auth";
export async function login(username, password) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    });
    if (response.status === 401) {
        throw new Error("Invalid username or password.");
    }
    if (!response.ok) {
        throw new Error("Unable to sign in. Please try again.");
    }
    return await response.json();
}