export const decryptBase64ToJSONArray = (base64EncodedString) => {
    // Decode the base64 encoded string.
    const decodedString = atob(base64EncodedString);

    // Convert the decoded string to a JSONArray.
    const jsonArray = JSON.parse(decodedString);

    // Return the JSONArray.
    return jsonArray;
};
export const encryptJSONArrayToBase64 = (jsonArray) => {
    // Convert the JSONArray to a string.
    const jsonString = JSON.stringify(jsonArray);

    // Encrypt the string using the base64 encoding algorithm.
    const base64EncodedString = btoa(jsonString);

    // Return the base64 encoded string.
    return base64EncodedString;
};