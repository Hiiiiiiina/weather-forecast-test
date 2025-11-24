document.getElementById("get-weather").addEventListener("click" , () => {
    const cityCode = document.getElementById("city-select").value;
    if (cityCode == "") {
        alert("都市を選んでください");
        return;
    }

    const url = `https://www.jma.go.jp/bosai/forecast/data/forecast/${cityCode}.json`;

    fetch(url)
    .then(response => response.json())
    .then(weather => {
        const area = weather[0].timeSeries[0].areas[0];
        const temperature =  weather[1].tempAverage.areas[0];

        document.getElementById("publishingOffice").lastElementChild.innerText = weather[0].publishingOffice;
        document.getElementById("reportDatetime").lastElementChild.innerText = weather[0].reportDatetime;
        document.getElementById("targetArea").lastElementChild.innerText = area.area.name;
        document.getElementById("today").lastElementChild.innerText = area.weathers[0];
        document.getElementById("tomorrow").lastElementChild.innerText = area.weathers[1];
        document.getElementById("dayAfterTomorrow").lastElementChild.innerText = area.weathers[2];
        document.getElementById("todayHighTemperature").lastElementChild.innerText = temperature.max + "℃";
        document.getElementById("todayLowTemperature").lastElementChild.innerText = temperature.min + "℃";
    })
    .catch(error => {
      console.log("エラー内容:", error);
      alert("Failed to fetch");
    });
});