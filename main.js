// COnditional statement

// var nilai = 85

// if(nilai >= 85){
//     alert("anda lulus")
// }else{
//     alert("anda tidak lulus")
// }

// var umur = 16

// if(umur >= 17){
//     alert("anda boleh punya ktp")
// }else{
//     alert("belum cukup umur")
// }

// sebuah var nilai = bebas
// jika nilai >= 70 anda lulus
// dibawah < 70 belum lulus

// var nilai  = prompt("masukan nilai")

// if(nilai >= 90){
//     alert("A")
// }else if(nilai >=60 && nilai < 90){
//     alert("B")
// }else{
//     alert("C")
// }
// for(var i = 1; i <= 10; i++){
//     console.log(i)
// }


// for(let i = 1; i <=100; i++){
//     console.log("Dzikir")
// }

// BIKIN SEBUAH PERLULANAGN YANG DIA MEMUNCULKAN KATA ISTIGFAR SAMPAI 50

// for(var i = 1;  i <= 100 ; i++){
//     if(i > 50){
//         console.log("anda lulus")
//     }else{
//         console.log("anda tidak lulus")
//     }
// }


console.log(document)
document.title = 'Belajar DOM'
console.log(document.body)

// const body = document.body
// body.append('Hello world')

// const h1 = document.createElement('h1')
// h1.innerHTML = 'INI H1'
// body.append(h1)

const tombol = document.getElementById('tombol')
tombol.style.background = 'red'
tombol.style.color = 'white'
tombol.style.border = 'none'
tombol.style.padding = '8px'

//function 
const body = document.body
const namaSaya = document.createElement('h1')
namaSaya.innerHTML = 'Boa Salosa'

const namaTugas = document.createElement('h2')
namaTugas.innerHTML = "Timnas Indonesia"

function ubahWarna(){
    body.append(namaSaya)
    tombol.style.background = 'blue'
    tombol.style.color = 'red'
}
function warnaH1(){
    namaSaya.style.color = 'red'
}

function tugas(){
    body.append(namaTugas)
}

function reset(){
    tombol.style.background = 'red'
    tombol.style.color = 'white'
}
