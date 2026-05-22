async function fetchApiGet(query) {
  if (query) {
    const response = await fetch(`https://fakestoreapi.com/${query}`);
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  }
}

async function fetchApiDelete(query) {
  if (query) {
    const response = await fetch(`https://fakestoreapi.com/${query}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  }
}

async function fetchApiPost(query, { title, price, category }) {
  const data = {
    id: 0,
    title: title,
    price: price,
    description: "New Product",
    category: category,
    image: "http://example.com",
  };
  if (query) {
    const response = await fetch(`https://fakestoreapi.com/${query}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  }
}
const handleFetch = async (request, query, body) => {
  try {
    let data;

    if (request === "get") {
      data = await fetchApiGet(query);
    }
    if (request === "delete") data = await fetchApiDelete(query);

    if (request === "post") {
      data = await fetchApiPost(query, {
        title: body[0],
        price: body[1],
        category: body[2],
      });
    }

    console.log(data);
  } catch (error) {
    console.error("Error:", error.message);
  }
};

const params = process.argv.slice(2);
const request = params[0];
const query = params[1];
const body = params.slice(2);
handleFetch(request, query, body);
