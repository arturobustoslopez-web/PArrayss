let myAge=53;

let myName="Arturo";
  fetch("https://webhook.site/3c2f9f99-72bf-41e3-b19f-0e0b51362d01",
    {
method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: myName,
      })
    })
    .then(response => response.text())
    .then(data => console.log(data));
