export const SERVER_URL = "http://localhost/cook_share/public/api/";

export async function connect(endpoint, method, headers, body) {
  let response = null;
  let responseData = {};
  if (method.toUpperCase() === "GET") {
    const queryParams = new URLSearchParams(body).toString();
    response = await fetch(SERVER_URL + endpoint + "?" + queryParams, {
      method: method.toUpperCase(),
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    });
  } else {
    response = await fetch(SERVER_URL + endpoint, {
      method: method.toUpperCase(),
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(body),
    });
  }
  if (response.status === 200) {
    responseData = await response.json();
  }
  return {
    responseData,
    status: response.status,
  };
}

