export function getErrorMessage(error, defaultMessage = "Ocorreu um erro") {
    const data = error.response?.data;

    if (!data) {
        return defaultMessage;
    }

    if (typeof data === "string") {
        return data;
    }

    if (data.message) {
        return data.message;
    }

    if (data.errors) {
        return Object.values(data.errors).flat().join(", ");
    }

    return defaultMessage;
}