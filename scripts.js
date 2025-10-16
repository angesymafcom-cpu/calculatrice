// console.log('hello world')
// alert('supprimer')
// prompt('supprimer')

// let nom="fafa"
// const age=25
// var taille=15
// console.log(typeof age);
// let tableau = ['stephane','nadia','falonne']
// let objet = {
//     'nom':'developpeur',
//     'age':17,
//     prenom:'staphe'
// }
// console.log(typeof tableau);
// console.log(typeof objet);/

// let json = [
//     {
//         nom:'developpeur',
//         age:'17',
//         tel:'stephane',
//     },
//     {
//         nom:'developpeur',
//         age:'17',
//         tel:'stephane',
//     },
//     {
//         nom:'developpeur',
//         age:'17',
//         tel:'stephane',
//     }
// ]
// console.log(typeof json);


// var counter+1=0
// var counter2=1
// for (let i= 0; i<101; i++) {
//     if(i%2==0) {
//         counter1++
        
//     }
    
//     if(i%2!=0){
//         counter2++
//     }
    
    
// }
// console.log("l' ensemble des nbres impaire est" +counter2);
    
// console.log("l' ensemble des nbres paire est" +counter1);


// console.log(nom,age,taille);
// console.log("je m' appelle " +nom+  " j' ai "  +age+   " j'ai "  + taille)
// var som1=0
// var som2=0
// for (let i= 0; i<9; i++) {
//     if(i%2==0){
//         som1+=i
//         console.log(som1)
//         }
    
//     if(i%2!=0){
//         som2+=i
//         console.log(som2)
//         }
// }
// console.log("la somme  des nbres impaire est" +som2)
// console.log("la somme  des nbres paire est" +som1)




// const x=prompt('ENTER A NUMBER')
// if (typeof x=='number') {
    

//     if (x%2==0) {
//         console.log("THE NUMBER " +x+ "IS EVEN")
//     }else
//         console.log("THE NUMBER " +x+ "IS ODD")
        

// }else
//     console.log('PLEASE SEND A Number')
    

// let nbre=prompt('enter a number')
// let fact=1
    
//     for(let i=nbre; i>=1; i--){
//         fact=fact*i
//     }
// console.log("le factoriel de ce nombre est:" +fact);
// }
// function factoriel(nombre) {
//     if (nombre>=1) {
//         const result= nombre*factoriel(nombre-1)
//         console.log(result)
//         return result
//     }else{
//     return 1
//     }
// }
        // lorsqu'on veut afficher la somme de 2 factoriel a parti d'une fonction on peut faire:
    // console.log(factoriel(3)+factoriel(4))

    



// function nom() {
//     let number=Number(prompt("enter un nbre"))
//     if(number){
//         if(number%2==0){
//         alert("le nombre est paire")
//         }else{
//             alert("le nombre est impaire")
//         }
        
//     }else{
//         nom()
//     }
// }

    
// nom()

// syntaxe pour recupere un element en html(une classe)
// const button = document.querySelector('.button');

// // ceci pour dire :apres avoir clique il s'affichera "Button clicked" ou encore apres avoir doubleclicke  dblclick
// button.addEventListener('click',()=> {
//     alert('Button clicked');
// });
// // ceci pour dire :apres  avoir depose votre souris sur le boutton  il s'affichera "Button clicked" 
// button.addEventListener('mousemove',()=> {
//     alert('Button clicked');
// });

// Avantage :ici on peut appliquer ceci sur differents bouttons sans tout fois rajouter cette fonction sur scripts.js
// function clickMe() {
//     alert('clicked');
// }



//Application des styles sur le boutton
// const button = document.querySelector('.button');

// function clickMe() {
//     button.textContent = "Appuyer";
//     button.style.backgroundColor = "red";
//     button.style.color = "white";
//     button.style.fontSize = "20px";
//     button.style.fontWeight= "bold";
//     button.style.padding = "10px 20px";
//     button.style.border = "none";
//     button.style.borderRadius = "5px";
//     button.style.cursor= "pointer";
// }
// const button = document.querySelector('.button');

// function clickMe() {
//     button.textContent = "Appuyer";
//     button.style.backgroundColor = "red";
//     button.style.color = "white";
//     button.style.fontSize = "20px";
//     button.style.fontWeight= "bold";
//     button.style.padding = "10px 20px";
//     button.style.border = "none";
//     button.style.borderRadius = "5px";
//     button.style.cursor= "pointer";
// }



// // Application : calculatrice
// //recuperer l'ecran et les bouttons
// const display = document.querySelector('#display');
// const buttons = document.querySelectorAll('button');

// //pour chaque boutton on ajoute un evenement au click
// buttons.forEach(btn => {
//   btn.addEventListener('click', () => {
//       //si le boutton est = on evalue l'expression
//     if (btn.textContent === '=') {
//       display.value = eval(display.value);
//       //si le boutton est C on efface l'ecran
// } else if (btn.textContent === 'C') {
//       display.value = '';
//       //sinon on ajoute le texte du boutton a l'ecran
// } else {
//       display.value += btn.textContent;
// }
// });
// });



const input= document.querySelector('input');

function afficher(vol) {
      input.value+=vol;
}

function supprimer() {
      input.value="";
}
function effacer() {
      input.value=input.value.slice(0,-1);
}
function calculer() {
      input.value=eval(input.value);
}
function factoriel() {
      for(let i=input.value-1; i>=1; i--){
            input.value=input.value*i;
      }
}
