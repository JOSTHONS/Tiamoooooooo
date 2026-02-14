let scene, camera, renderer, heart;
let contador = 0;

function iniciar(){
    document.getElementById("intro").style.display="none";
    document.getElementById("ui").classList.remove("hidden");
    document.getElementById("musica").play();
    iniciar3D();
}

function iniciar3D(){
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
    renderer = new THREE.WebGLRenderer({alpha:true});
    renderer.setSize(window.innerWidth,window.innerHeight);
    document.body.appendChild(renderer.domElement);

    camera.position.z = 6;

    // Corazón 3D real (forma personalizada)
    const shape = new THREE.Shape();
    shape.moveTo(0,0);
    shape.bezierCurveTo(0,3,-3,3,-3,0);
    shape.bezierCurveTo(-3,-3,0,-3,0,-1);
    shape.bezierCurveTo(0,-3,3,-3,3,0);
    shape.bezierCurveTo(3,3,0,3,0,0);

    const geometry = new THREE.ExtrudeGeometry(shape,{depth:1,bevelEnabled:true,bevelSize:0.3});
    const material = new THREE.MeshStandardMaterial({color:0xff0055,metalness:0.8,roughness:0.2});
    heart = new THREE.Mesh(geometry,material);
    scene.add(heart);

    const light = new THREE.PointLight(0xffffff,2);
    light.position.set(5,5,5);
    scene.add(light);

    animate();
}

function animate(){
    requestAnimationFrame(animate);
    heart.rotation.y += 0.01;
    heart.rotation.x += 0.005;
    camera.position.x = Math.sin(Date.now()*0.001)*2;
    camera.lookAt(0,0,0);
    renderer.render(scene,camera);
}

// BOTÓN NO QUE HUYE
const noBtn = document.getElementById("no");
noBtn.addEventListener("mouseover",()=>{
    const x = Math.random()*300 - 150;
    const y = Math.random()*200 - 100;
    noBtn.style.transform=`translate(${x}px,${y}px)`;
});

// LÓGICA
const preguntas=[
"¿Estás segura? 🥺",
"¿Pero muy segura? 😢",
"¿Segurísima? 💔",
"¿Segura segura? 😭",
"¿No lo quieres pensar? 😔",
"¿Última oportunidad? 😞",
"¿En serio? 😢",
"¿Totalmente segura? 💔",
"¿Ya es definitivo? 😔",
"💔 Rompiste mi corazón, come caca 💔"
];

document.getElementById("no").onclick=()=>{
    if(contador<9){
        document.getElementById("pregunta").innerText=preguntas[contador];
        contador++;
    }else{
        document.getElementById("mensaje").innerHTML=preguntas[9];
        document.body.style.background="black";
        setTimeout(()=>{window.close();},2000);
    }
};

document.getElementById("si").onclick=()=>{
    document.getElementById("mensaje").innerHTML=
    "🎆✨ GRACIAS AMORCITO 💖✨<br>Te haré la mujer más feliz del mundo<br><b>TIAMOOOOOOOOOOOOOOO 💘</b>";
    heart.material.color.set(0xffd700);
};