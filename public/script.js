const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");
const selectedCard = document.getElementById("selectedCard");
const villageName = document.getElementById("villageName");
const fullAddress = document.getElementById("fullAddress");

searchInput.addEventListener("input", async () => {
  const query = searchInput.value.trim();

  resultsDiv.innerHTML = "";
  selectedCard.classList.add("hidden");

  if (query.length < 2) {
    return;
  }

  try {
    const response = await fetch(
      `/v1/autocomplete?q=${encodeURIComponent(query)}&hierarchyLevel=village`,
      {
        headers: {
          "X-API-Key": "bluestock_demo_key_123"
        }
      }
    );

    const apiResponse = await response.json();

    resultsDiv.innerHTML = "";

    if (!apiResponse.success || !apiResponse.data || apiResponse.data.length === 0) {
      resultsDiv.innerHTML = `<div class="result-item">No results found</div>`;
      return;
    }

    apiResponse.data.forEach((item) => {
      const div = document.createElement("div");
      div.className = "result-item";
      div.textContent = `${item.label} — ${item.fullAddress}`;

      div.addEventListener("click", () => {
        villageName.textContent = item.label;
        fullAddress.textContent = item.fullAddress;
        selectedCard.classList.remove("hidden");
        resultsDiv.innerHTML = "";
        searchInput.value = item.label;
      });

      resultsDiv.appendChild(div);
    });
  } catch (error) {
    console.error("Error fetching search results:", error);
    resultsDiv.innerHTML = `<div class="result-item">Error fetching data</div>`;
  }
});