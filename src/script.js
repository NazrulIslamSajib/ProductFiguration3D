import * as THREE from "three";
import GUI from "lil-gui"; 
import { GLTFLoader, OrbitControls } from "three/examples/jsm/Addons.js"; 




/**
 * Debug
 */
///const gui = new GUI();

const params = {
    color: "#ffffff",
    surface:"#ffffff"
};

/* loading */ 

/* loading manager */
const loaderEl = document.getElementById("loader");
const loaderText = document.getElementById("loader-text");
const loaderFill = document.getElementById("loader-fill");

const loadingManager = new THREE.LoadingManager();

loadingManager.onProgress = (url, loaded, total) => {
  const percent = Math.round((loaded / total) * 100);
  loaderText.textContent = `Loading... ${percent}%`;
  loaderFill.style.width = percent + "%";
};

loadingManager.onLoad = () => {
  loaderEl.classList.add("hidden");
};

loadingManager.onError = (url) => {
  console.error("Failed to load:", url);
  loaderText.textContent = "Error loading some files";
};

/* loading end*/


/**
 * Base
 */
// Canvas 
const canvas = document.querySelector("canvas.webgl");
const box = document.querySelector(".canvas-box"); // left div


// Scene
const scene = new THREE.Scene();

/**
 * Test cube
 */
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: "#ff0000" })
);
///scene.add(cube); 

const ambientLight = new THREE.AmbientLight(0xffffff, 2); 

// 2. Add it to your scene
scene.add(ambientLight); 

const directionalLight = new THREE.DirectionalLight(0xffffff,5);
scene.add(directionalLight);

/**
 * Sizes
 */
const sizes = {
  width: box.clientWidth,
  height: box.clientHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = box.clientWidth;
  sizes.height = box.clientHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera


/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas, 
  alpha:true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const camera = new THREE.PerspectiveCamera(
  35,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.z = 10; 
camera.position.y=3;
scene.add(camera);
const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;

controls.dampingFactor = 0.05; 

/* loader */ 
const loader = new GLTFLoader(loadingManager);
const group = new THREE.Group();  
const textureLoader = new THREE.TextureLoader(loadingManager); 
const texture = textureLoader.load("texture1.png"); 
const texture1 = textureLoader.load("texture3.jpg"); 

let surface = null; 
let kitchen = null; 
let flower = null;
let tissue = null;

loader.load("/table_surface_2.glb", (gltf) => {
   
    kitchen = gltf.scene; 
    ///console.log("sajib",kitchen);
    scene.add(kitchen); 
    ///console.log(kitchen);

    surface = gltf.scene.getObjectByName("surface");   
   /// console.log(surface); 
    surface.material.map=texture;
    ///console.log(surface);
  /// console.log(surface);
    /*
    gui.addColor(params, 'surface').onChange((value) => {

         surface.material.color.set(value);
    });
    */
     
   

    gltf.scene.traverse((child)=>{
         if (child.isMesh && child.name.startsWith("drawer")) {

          ///child.material = child.material.clone(); 
            child.material.map=texture1;
            child.material.color.set(params.color);  
            child.material.metalness=0.5;
           
          } 
         
    })   
    /*
        // Only ONE color picker
    gui.addColor(params, 'color').onChange((value) => {

        gltf.scene.traverse((child) => {

            if (child.isMesh && child.name.startsWith("drawer")) {
                child.material.color.set(value);
            }

        });

    });
    */
        

    
    ///console.log(group); 
    ///group.material.color.set("blue");
    ///scene.add(group);
  ///  scene.add(surface);
    ///console.log(surface);
});

///gas stove 
loader.load("/ASSET.glb", (gltf) => {
   
    const gas = gltf.scene; 
    gas.position.y=1.1;
    scene.add(gas); 
    
    
});

loader.load("/tissue.glb", (gltf) => {
   
    tissue = gltf.scene;  
    tissue.position.y=1.2; 
    tissue.position.x=-1.1;
    scene.add(tissue); 
    
    
});  
loader.load("/flower.glb", (gltf) => {
   
    flower = gltf.scene; 
    flower.position.y=1.2; 
    flower.position.x=-1.1;  
    flower.scale.set(2,2,2);
    ///scene.add(tis); 
    
    
});  


loader.load(
    "/manyUpdate4.glb",

    (gltf) => {
        const oven = gltf.scene;
        
        oven.position.y = 1.1;
        oven.position.x = 1; 
        oven.position.z = -1;

        scene.add(oven);

        console.log("Oven loaded successfully!", oven); 
       /// gui.add(oven.position, "x", -10, 10, 0.1).name("Oven X");
       /// gui.add(oven.position, "y", -10, 10, 0.1).name("Oven Y");
        ///gui.add(oven.position, "z", -10, 10, 0.1).name("Oven Z");
    },

    (progress) => {
        console.log(
            "Loading progress:",
            (progress.loaded / progress.total) * 100,
            "%"
        );
    },

    (error) => {
        console.error("Error loading oven:", error);
    }
);






const textureItems = document.querySelectorAll(".texture-item");
const textureItems_1 = document.querySelectorAll(".texture-item-1"); 
const leftSideMesh = document.querySelectorAll(".left-side-mesh");

leftSideMesh.forEach((item) => {
  item.addEventListener("click", () => {
    const objectName = item.dataset.obj;

 
    const accessories = { flower, tissue };

    Object.values(accessories).forEach((obj) => {
      if (obj) scene.remove(obj);
    });


    const selected = accessories[objectName];
    if (!selected) return; 

    scene.add(selected);
  });
});

textureItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (!surface) return; 

    const path = item.querySelector("img").getAttribute("src");

    const tex = textureLoader.load(path); 
    surface.material.map=tex;


  });
}); 
textureItems_1.forEach((item) => {
  item.addEventListener("click", () => {
    if (!kitchen) return; 

    const path = item.querySelector("img").getAttribute("src");

    const tex = textureLoader.load(path); 
    kitchen.traverse((child)=>{
         if (child.isMesh && child.name.startsWith("drawer")) {

          ///child.material = child.material.clone(); 
            child.material.map=tex;
          /// child.material.color.set(params.color);  
            child.material.metalness=0.5;
           
          } 
         
    })  


  });
});


/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();
   controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
