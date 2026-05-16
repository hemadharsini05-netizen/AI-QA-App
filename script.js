async function askAI(){

  const question = document.getElementById("question").value;

  const answer = document.getElementById("answer");

  answer.innerHTML = "Loading...";

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBwdhfbGVn_-pBqdmlw9qv5N8ahI22O84Q",
    {
      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        contents:[
          {
            parts:[
              {
                text:question
              }
            ]
          }
        ]
      })
    }
  );

  const data = await response.json();

  answer.innerHTML =
    data.candidates[0].content.parts[0].text;
}