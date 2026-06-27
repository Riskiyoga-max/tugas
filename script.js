const daftar = document.getElementById("daftarTugas");

for(let i=1;i<=19;i++){

daftar.innerHTML += `

<div class="card">

<h3>Pertemuan ${i}</h3>

<p>Tugas Pertemuan ${i}</p>

<button onclick="lihat(${i})">

Lihat

</button>

</div>

`;

}

function lihat(no){

document.getElementById("hasil").src="tugas/p"+no+".html";
 "tugas/p" + no + ".html";

 function login(){

let username=document.getElementById("username").value;

let password=document.getElementById("password").value;

if(username=="admin" && password=="12345"){

document.getElementById("hasil").innerHTML=
"<span style='color:#00ff99'>✔ Login Berhasil</span>";

}
else{

document.getElementById("hasil").innerHTML=
"<span style='color:#ff4444'>✖ Username atau Password Salah</span>";

}

}
}