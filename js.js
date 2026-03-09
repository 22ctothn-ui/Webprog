async function convert(){

    let amount = document.getElementById("amount").value;
    let currency = document.getElementById("currency").value;
    
    let url = `https://hexarate.paikama.co/api/rates/latest/HUF?target=${currency}`;
    
    let response = await fetch(url);
    let data = await response.json();
    
    let rate = data.data.mid;
    
    let result = amount * rate;
    
    document.getElementById("result").innerText =
    `${amount} HUF = ${result.toFixed(2)} ${currency}`;
    
    }