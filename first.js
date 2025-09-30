let btn = document.querySelector("button");
let usertex = document.querySelector("input");
let ul = document.querySelector("ul");
let iteam = document.querySelectorAll("li");

let to_do = new Promise(function (resolve, failure) {
  let cond = true;
  if (cond == true) {
    resolve();
  } else {
    failure();
  }
})

to_do
  .then(() => {
    btn.addEventListener("click", function () {

      let newIteam = document.createElement("li");
      newIteam.innerText = usertex.value;

      let btn1 = document.createElement("button");
      btn1.classList.add("main");
      btn1.innerText = "Delete";
      newIteam.appendChild(btn1);
  
      btn1.addEventListener("click", function () {
        newIteam.remove();
      });

      // usertex.addEventListener("keydown", function (e) {
      //   if (e.key === "Enter") {
      //     btn.click(); 
      //   }
      // });

      ul.appendChild(newIteam);
      console.log(usertex.value);
      usertex.value = "";

    })

  })
  .catch(function (error) {
    console.log(error);
  })