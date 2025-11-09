
let mat=new Array();
let sol=new Array();
let diff="easy";

fetch("https://sudoku-api.vercel.app/api/dosuku")
.then((response)=>{
    return response.json();
})  
.then((obj)=>{
    return obj.newboard;
})
.then((newboard)=>{
    return newboard.grids;
})
.then((grids)=>{
    return grids[0];
})
.then((zeroObj)=>{
    diff=zeroObj.difficulty;

    for(let i=0;i<9;i++){
        let new_arr=zeroObj.value[i].map((el)=>{
            return el;
        });
        mat.push(new_arr);
    }
    for(let i=0;i<9;i++){
        let new_arr=zeroObj.solution[i].map((el)=>{
            return el;
        });
        sol.push(new_arr);
    }
    ready();
})

.catch((error)=>{
    console.log(error);
})
let active_cell=null;
function ready(){
    console.log(mat);
    console.log(sol);
    console.log(diff);
    // making the sudoku
    for(let i=0;i<9;i++){
        for(let j=0;j<9;j++){
            if(mat[i][j]!=0){
                let box=document.querySelector(`#c${i}${j}`);
                let p=document.createElement("p");
                p.innerText=mat[i][j];
                box.appendChild(p);
                box.setAttribute("id","done");
                box.style.background="#414141";
                box.style.color="white";
            }
        }
    }
    
    window.addEventListener("click",(el)=>{
        if(el.target.id[0]=='c'){
            active_cell=el.target;
            
        }
    });
    window.addEventListener("keydown",(e)=>{
        if(active_cell!=null){
            if (e.key >= '1' && e.key <= '9') {
                
                let r=Number(active_cell.id[1]);
                let c=Number(active_cell.id[2]);
                mat[r][c]=Number(e.key);
                // console.log(mat);
                // console.log(mat[r][c]);
                active_cell.innerHTML = ""; // remove old content if any
                let p = document.createElement("p");
                p.innerText = e.key;
                active_cell.append(p);
                // console.log(mat);
                if(check(mat,sol)==true){
                    // console.log(mat);
                    let h1=document.querySelector("h1");
                    h1.innerText="Congratulations! You Won."
                }
              }
            else if(e.key==='Backspace'){
                // console.log("hello");
                let r=Number(active_cell.id[1]);
                let c=Number(active_cell.id[2]);
                mat[r][c]=0;
                let p=active_cell.firstElementChild;
                p.remove();
            }
            
        }
    })


    let ans=document.querySelector("#ans");
    ans.innerText=`${diff}`;
}

function check(mat,sol){
    let flag=true;
    for(let i=0;i<9;i++){
        for(let j=0;j<9;j++)if(mat[i][j]!=sol[i][j])return false;
        
    }
    return true;
}



  