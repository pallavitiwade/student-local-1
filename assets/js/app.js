const stdform=document.getElementById("stdform");
const contactcontrol=document.getElementById("contact");
const emailcontrol=document.getElementById("email");
const lnamecontrol=document.getElementById("lname");
const fnamecontrol=document.getElementById("fname");
const Addbtn=document.getElementById("Addbtn");
const updatebtn=document.getElementById("updatebtn");

let students = [
  {
    stdid: "a1b2c3d4-1a2b-4c5d-9e10-111213141516",
    fname: "jhon",
    lname: "doe",
    email: "jhondoe@gmail.com",
    contact: "8899776332"
  },
  {
    stdid: "b2c3d4e5-2b3c-4d6e-8f11-212223242526",
    fname: "july",
    lname: "doe",
    email: "julydoe@gmail.com",
    contact: "8867543265"
  },
  {
    stdid: "c3d4e5f6-3c4d-4e7f-9a12-313233343536",
    fname: "may",
    lname: "doe",
    email: "maydoe@gamil.com",
    contact: "8867543233"
  }
  
];

 if(localStorage.getItem('students')){
    students=JSON.parse(localStorage.getItem('students'))
 }else{
     students=[]
 }
  
console.log(students)
function snackbar(msg,iconValue){
    Swal.fire({
		title: msg,
		timer: 3000,
        icon:iconValue
	})

}



function create(arr){
    let result=" ";
arr.forEach((ele,i)=> {
result +=` <tr id="${ele.stdid}">
                                <td>${i+1}</td>
                                <td>${ele.fname}${ele.lname}</td>
                                <td>${ele.email}</td>
                                <td>${ele.contact}</td>
                                <td>
                                
                                <i onclick="onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                                </td>
                                <td>
                                <i onclick="onremove(this)" role="button" class="fa-solid fa-trash fa-2x fa-2x text-danger"></i>
                                
                                </td>
                            </tr>`
    
});
let stdcontainer=document.getElementById("stdcontainer");
stdcontainer.innerHTML=result;
 return result;
}
create(students)

function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}
const onsubmithandler=(eve)=>{
    eve.preventDefault();
    let stdObj={
        lname:lnamecontrol.value,
        fname:fnamecontrol.value,
        email:emailcontrol.value,
        contact:contactcontrol.value,
        stdid:uuid()
    }
    stdform.reset();
   students.push(stdObj);
   localStorage.setItem('students',JSON.stringify(students))

   let tr=document.createElement("tr");
   tr.id = stdObj.stdid;
   tr.innerHTML = `
    <td>${students.length}</td>
    <td>${stdObj.fname} ${stdObj.lname}</td>
    <td>${stdObj.email}</td>
    <td>${stdObj.contact}</td>
    <td>
      <i onclick="onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
    </td>
    <td>
      <i onclick="onremove(this)" role="button" class="fa-solid fa-trash fa-2x text-danger"></i>
    </td>
  `;

  stdcontainer.append(tr);
  Swal.fire({
    icon: 'success',
    title: 'Student Added',
    timer: 1500,
    
  });
}
stdform.addEventListener("submit",onsubmithandler);

const onremove=(ele)=>{
    let remove_Id=ele.closest("tr").id;
    let getconfirm=confirm(`are u sure ,u want to remove${remove_Id}`);
    if(getconfirm){
        //get the index no of the object
        let index=students.findIndex(ele=>ele.stdid===remove_Id);
        //remove the object from array by using index no.
        let std=students.splice(index,1);
        localStorage.setItem('students',JSON.stringify(students))
        //remove from ui
        ele.closest("tr").remove();
        
        let allids=[...document.querySelectorAll("#stdcontainer tr td:first-child")];
        allids.forEach((td,i)=>{
            td.innerText=i+1
        });
        Swal.fire({
      icon: 'success',
     title: 'Removed!',
     timer: 1500,
});
    }
}


let edit_id;
const onEdit = (ele) => {
  edit_id = ele.closest("tr").id;
localStorage.setItem("edit_id",edit_id)
  let edit_obj = students.find(ele => ele.stdid === edit_id);

  fnamecontrol.value = edit_obj.fname;
  lnamecontrol.value = edit_obj.lname;
  emailcontrol.value = edit_obj.email;
  contactcontrol.value = edit_obj.contact;

  Addbtn.classList.add("d-none");
  updatebtn.classList.remove("d-none");
};
function onstdUpdate(){
    let UPDATED_ID = localStorage.getItem('edit_id');
    localStorage.removeItem('edit_id')
    let update_obj={
        lname:lnamecontrol.value,
        fname:fnamecontrol.value,
        email:emailcontrol.value,
        contact:contactcontrol.value,
        stdid:UPDATED_ID
    }
    stdform.reset();
    //get index number of object
    let getindex=students.findIndex(ele=>ele.stdid===edit_id)
    //update the object in array
    students[getindex]=update_obj;
    //update in ui
    let tr=[...document.getElementById(edit_id).children];
    tr[1].innerText=`${update_obj.fname} ${update_obj.lname}`
    tr[2].innerText=update_obj.email;
    tr[3].innerText=update_obj.contact;
    Addbtn.classList.remove("d-none");
  updatebtn.classList.add("d-none");
}
updatebtn.addEventListener("click", onstdUpdate);