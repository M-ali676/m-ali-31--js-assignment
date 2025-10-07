 const url = "https://api.openweathermap.org/data/2.5/weather";
const apiKey = "f00c38e0279b7bc85480c3fe775d518c";
const city = "Karachi";

(async () => {
  const temp = `${url}?q=${city}&appid=${apiKey}&units=metric`;
  console.log("Fetching:", temp);

  try {
    const res = await fetch(temp);
    console.log("Status:", res.status);

    const data = await res.json();
    console.log("Data:", data);
  } catch (err) {
    console.error("Fetch error:", err);
  }
})();

