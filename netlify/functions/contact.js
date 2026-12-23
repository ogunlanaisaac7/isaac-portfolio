exports.handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({
                success: false,
                message: "Method not allowed"
            })
        };
    }

    try {
        const data = JSON.parse(event.body);

        const response = await fetch(
            "https://formsubmit.co/ajax/ogunlanaisaac7@gmail.com",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    subject: data.subject,
                    message: data.message
                })
            }
        );

        const responseText = await response.text();

let result;

try {
    result = JSON.parse(responseText);
} catch {
    throw new Error(
        `FormSubmit returned HTML instead of JSON. HTTP status: ${response.status}. Response: ${responseText.slice(0, 200)}`
    );
}

        if (!response.ok || result.success === "false" || result.success === false) {
    throw new Error(result.message || JSON.stringify(result));
}

        return {
            statusCode: 200,
            body: JSON.stringify({
                success: true,
                message: "Message sent successfully!"
            })
        };

    } catch (error) {
    console.error("Contact function error:", error);

    return {
        statusCode: 500,
        body: JSON.stringify({
            success: false,
            message: error.message
        })
    };
}
};