const escena = new THREE.Scene();
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);

const ancho = window.innerWidth;
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;


function crearRombo(ancho, alto) {
    const formaRombo = new THREE.Shape();
    formaRombo.moveTo(0, alto / 2);          
    formaRombo.lineTo(ancho / 2, 0);        
    formaRombo.lineTo(0, -alto / 2);       
    formaRombo.lineTo(-ancho / 2, 0);      
    formaRombo.closePath();
    return formaRombo;
}


const anchoRombo = 100;
const altoRombo = 150;


const geometría1 = new THREE.ShapeGeometry(crearRombo(anchoRombo, altoRombo));
const material1 = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
const rombo1 = new THREE.Mesh(geometría1, material1);
escena.add(rombo1);


const geometría2 = new THREE.ShapeGeometry(crearRombo(anchoRombo, altoRombo));
const material2 = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true }); 
const rombo2 = new THREE.Mesh(geometría2, material2);
rombo2.position.x = 200;
escena.add(rombo2);

function animacion() {
    requestAnimationFrame(animacion);
    rombo1.rotation.z += 0.05;  
    rombo2.rotation.z += 0.05; 
    renderizador.render(escena, camara);
}

animacion();

window.addEventListener('resize', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});
