  // Add Classes
  let Add_Input = document.querySelector(".classes-to-add");
  let Remove_Input = document.querySelector(".classes-to-remove");
  let AddCurrent = document.querySelector(`[title="Current"]`);
  let h5 = document.querySelector("h5");
  let result = h5.nextElementSibling;
  
  Add_Input.onblur = () => {
    let Input_Value = Add_Input.value.trim().toLowerCase();
    if(Input_Value !== "") {
      Input_Value = Input_Value.split(" ");
      Input_Value.forEach(cls => AddCurrent.classList.add(cls));
    }
    let Classes = AddCurrent.className.split(" ").filter(c => c != "").sort();
    result.innerHTML = "";
    if(Classes.length === 0) result.innerHTML = "No Classes To Show";
    else Classes.forEach(cls => result.innerHTML += `<span>${cls}</span>`);
    Add_Input.value = "";
  };
  // Remove Classes
  Remove_Input.onblur = () => {
    let Input_Value = Remove_Input.value.trim().toLowerCase();
    if(Input_Value !== "") {
      Input_Value = Input_Value.split(" ");
      Input_Value.forEach(cls => AddCurrent.classList.remove(cls));
    }
    let Classes = AddCurrent.className.split(" ").filter(c => c != "").sort();
    result.innerHTML = "";
    if(Classes.length === 0) result.innerHTML = "No Classes To Show";
    else Classes.forEach(cls => result.innerHTML += `<span>${cls}</span>`);
    Remove_Input.value = "";
  };

