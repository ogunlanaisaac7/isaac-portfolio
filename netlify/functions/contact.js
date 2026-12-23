exports.handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ message: "Method not allowed" })
        };
    }

    try {
        const data = JSON.parse(event.body);

        return {
            statusCode: 200,
            body: JSON.stringify({
                success: true,
                message: "Contact request received!"
            })
        };
    } catch (error) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                success: false,
                message: "Invalid request"
            })
        };
    }
};