const API_KEY = "YOUR_API_KEY";

async function getData() {
  const response = await fetch("https://alchemy.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer UFGgLKBW2zCyPSxSjG5oRf9jRdWsyWB4`,
    },
    body: JSON.stringify({
      symbol: "SOL",
    }),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  console.log(response)

//   const data = await response.json();
  console.log("here")
 

  return {
    "here" : 1
  };
}

getData().catch(console.error);