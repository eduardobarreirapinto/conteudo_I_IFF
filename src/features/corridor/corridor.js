import { routeHref } from '../../navigation/routes.js';

const BABYLON = window.BABYLON;
const isLibraryRoom = /\/biblioteca\.html$/i.test(window.location.pathname);
const isLaboratoryRoom = /\/laboratorios\.html$/i.test(window.location.pathname);
const isDedicatedRoom = isLibraryRoom || isLaboratoryRoom;

    document.addEventListener("DOMContentLoaded", function () {
      var canvas = document.getElementById("renderCanvas");
      var engine = new BABYLON.Engine(canvas, true);

      var createScene = function () {
            var scene = new BABYLON.Scene(engine);
            scene.enablePhysics(new BABYLON.Vector3(0, -9.81, 0), new BABYLON.CannonJSPlugin());
            // Habilitar detecção de colisão na cena
            scene.collisionsEnabled = true;
            
            var light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
            light.intensity = 0.7;

            // Crie uma imagem HDRI e atribua-a ao ambiente da cena
            var hdrTexture = new BABYLON.CubeTexture("https://www.babylonjs-playground.com/textures/environment.dds", scene);
            scene.environmentTexture = hdrTexture;

            // Luz adicional para iluminar o teto
            var ceilingLight = new BABYLON.HemisphericLight("ceilingLight", new BABYLON.Vector3(0, -1, 0), scene);
            ceilingLight.intensity = 0.5;

            var ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 10, height: 10 }, scene);
            var groundMaterial = new BABYLON.StandardMaterial("groundMaterial", scene);
            groundMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/chao.jpg", scene);
            // Ajustar as coordenadas de textura (UVs)
            groundMaterial.diffuseTexture.uScale = 6.5; // Aumenta a escala horizontal da textura
            groundMaterial.diffuseTexture.vScale = 6.5; // Aumenta a escala vertical da textura
            ground.material = groundMaterial;
            ground.checkCollisions = true;
            ground.physicsImpostor = new BABYLON.PhysicsImpostor(ground, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            
            if (!isDedicatedRoom) {
            // O personagem e sua estação de trabalho aparecem somente no corredor inicial.
            // Importe o modelo do aluno usando ImportMeshAsync
            const alunoPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "aluno_digitando.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            alunoPromise.then((result) => {
                // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
                const meshes = result.meshes;

                // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
                if (meshes.length > 0) {
                    // Neste exemplo, iremos posicionar o aluno no ponto (0, 0, 0) da cena
                    meshes[0].position = new BABYLON.Vector3(3.8, .03, 3.4);

                    // Você também pode rotacionar o mesh, se necessário
                    meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                    // Você pode escalar o mesh se necessário
                    meshes[0].scaling = new BABYLON.Vector3(.7, .7, .7);
                } else {
                    console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
                }
            }).catch((error) => {
                console.error("Ocorreu um erro ao carregar o modelo: ", error);
            });           
            }

            
            // // Importe o modelo do professor usando ImportMeshAsync
            // const professorPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "professor.glb", scene);

            // // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            // professorPromise.then((result) => {
            //     // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
            //     const meshes = result.meshes;

            //     // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            //     if (meshes.length > 0) {
            //         // Neste exemplo, iremos posicionar o professor no ponto (0, 0, 0) da cena
            //         meshes[0].position = new BABYLON.Vector3(0, 0, 0);

            //         // Você também pode rotacionar o mesh, se necessário
            //         meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

            //         // Você pode escalar o mesh se necessário
            //         meshes[0].scaling = new BABYLON.Vector3(1.3, 1.3, 1.3);
            //     } else {
            //         console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            //     }
            // }).catch((error) => {
            //     console.error("Ocorreu um erro ao carregar o modelo: ", error);
            // });                       

            // // Importe o modelo  usando ImportMeshAsync
            // const alunaPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "aluna.glb", scene);

            // // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            // alunaPromise.then((result) => {
            //     // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
            //     const meshes = result.meshes;

            //     // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            //     if (meshes.length > 0) {
            //         // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
            //         meshes[0].position = new BABYLON.Vector3(1, 1.55, 0);

            //         // Você também pode rotacionar o mesh, se necessário
            //         // meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

            //         // Você pode escalar o mesh se necessário
            //         meshes[0].scaling = new BABYLON.Vector3(1, 1, 1);
            //     } else {
            //         console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            //     }
            // }).catch((error) => {
            //     console.error("Ocorreu um erro ao carregar o modelo: ", error);
            // });  

            // // Importe o modelo do 
            // const computador2Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "computador2.glb", scene);

            // // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            // computador2Promise.then((result) => {
            //   // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
            //   const meshes = result.meshes;

            //   // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            //   if (meshes.length > 0) {
            //       // Neste exemplo, iremos posicionar no ponto (0, 0, 0) da cena
            //       meshes[0].position = new BABYLON.Vector3(-4.5, .8, 3);

            //       // Você também pode rotacionar o mesh, se necessário
            //       meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

            //       // Você pode escalar o mesh se necessário
            //       meshes[0].scaling = new BABYLON.Vector3(1, 1, 1);
            //   } else {
            //       console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            //   }
            // }).catch((error) => {
            //   console.error("Ocorreu um erro ao carregar o modelo: ", error);
            // });

            if (!isDedicatedRoom) {
            // Plantas, cachorro e mesas decoram o corredor inicial, não a sala Biblioteca.
            // Importe o modelo 
            const planta1Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "planta1.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            planta1Promise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(-4.6, 0, -1);

                  // Você também pode rotacionar o mesh, se necessário
                  //meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(.2, .2, .2);
              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            });  

            // Importe o modelo  usando ImportMeshAsync
            const planta2Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "planta2.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            planta2Promise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(4.6, 0, -1);

                  // Você também pode rotacionar o mesh, se necessário
                  //meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(1.4, 1.4, 1.4);
              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            });               


            // Importe o modelo  usando ImportMeshAsync
            const petPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../features/corridor/assets/", "pet.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            petPromise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(-6.3,2, 3.7);

                  // Você também pode rotacionar o mesh, se necessário
                  meshes[0].rotation = new BABYLON.Vector3(0, 0, 0);
                  
                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(1.0, 1.0, 1.0);

              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            }); 
            // Importe o modelo  usando ImportMeshAsync
            const computador1Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "computador1.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            computador1Promise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(8.05, 3.4, 1);

                  // Você também pode rotacionar o mesh, se necessário
                  meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(1, 1, 1);
              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            }); 
            }

          // A biblioteca usa a parede esquerda para a estante, então a porta existe só no corredor.
          if (!isDedicatedRoom) {
          // Importe o modelo usando ImportMeshAsync
          const portaEsquerdaPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../features/corridor/assets/", "porta.glb", scene);

          // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
          portaEsquerdaPromise.then((result) => {
            // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            if (result.meshes && result.meshes.length > 0) {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Neste exemplo, iremos posicionar a porta no ponto (0, 0, 0) da cena
              meshes[0].position = new BABYLON.Vector3(-4.99, 0, 0);

              // Você também pode rotacionar o mesh, se necessário
              meshes[0].rotation = new BABYLON.Vector3(0, - Math.PI / 2, 0);

              // Você pode escalar o mesh se necessário
              meshes[0].scaling = new BABYLON.Vector3(1.3, 1, 1);
              // Crie um box envolvendo a porta
              } else {
              console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            }
          }).catch((error) => {
            console.error("Ocorreu um erro ao carregar o modelo: ", error);
          });
          }

          // Importe o modelo  usando ImportMeshAsync
          if (!isDedicatedRoom) {
          const portaDireitaPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../features/corridor/assets/", "porta.glb", scene);

          // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
          portaDireitaPromise.then((result) => {
            // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            if (result.meshes && result.meshes.length > 0) {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Neste exemplo, iremos posicionar a porta no ponto (0, 0, 0) da cena
              meshes[0].position = new BABYLON.Vector3(4.90, 0, 0);

              // Você também pode rotacionar o mesh, se necessário
              meshes[0].rotation = new BABYLON.Vector3(0, - Math.PI / 2, 0);

              // Você pode escalar o mesh se necessário
              meshes[0].scaling = new BABYLON.Vector3(1.2, 1, 1);
              // Crie um box envolvendo a porta
              } else {
              console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            }
          }).catch((error) => {
            console.error("Ocorreu um erro ao carregar o modelo: ", error);
          });    
          }
          
          if (!isDedicatedRoom) {
          // Mesa de jogos e seu alvo de clique só existem no corredor inicial.
          // Importe o modelo  usando ImportMeshAsync
          const computadorGamerPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "gaming_pc.glb", scene);

          // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
          computadorGamerPromise.then((result) => {
            // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
            const meshes = result.meshes;

            // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            if (meshes.length > 0) {
                // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                meshes[0].position = new BABYLON.Vector3(-3, -0.2, 3);

                // Você também pode rotacionar o mesh, se necessário
                meshes[0].rotation = new BABYLON.Vector3(0, 0, 0);

                // Você pode escalar o mesh se necessário
                meshes[0].scaling = new BABYLON.Vector3(.3, .55, .3);
            } else {
                console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            }
          }).catch((error) => {
            console.error("Ocorreu um erro ao carregar o modelo: ", error);
          }); 

            var computadorGamerColisao = BABYLON.MeshBuilder.CreateBox("leftDoor", { width: 1, height: 1.2, depth: 1.6 }, scene);
            computadorGamerColisao.position.x = -4.5;
            computadorGamerColisao.position.y = 1;
            computadorGamerColisao.position.z = 3;
            computadorGamerColisao.checkCollisions = true;
            computadorGamerColisao.physicsImpostor = new BABYLON.PhysicsImpostor(leftDoor, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            // Definir o material transparente
            var materialInvisivel = new BABYLON.StandardMaterial("materialInvisivel", scene);
            materialInvisivel.alpha = 0; // Configurar a transparência para 0 (totalmente transparente)
            computadorGamerColisao.material = materialInvisivel; 

            computadorGamerColisao.actionManager = new BABYLON.ActionManager(scene);

            // Crie um gatilho para o evento de clique do mouse
            computadorGamerColisao.actionManager.registerAction(
            new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger, // Gatilho para o evento de clique do mouse
            function (evt) {
            // Ação a ser executada quando o clique ocorrer na porta
            console.log("Clique na porta detectado!");
            // Aqui você pode redirecionar para outra página, exibir informações, etc.
            // Por exemplo:
            window.location.href = "../features/corridor/jogos/jogos.html";
            })); 
          }
 
            var paredeMaterial = new BABYLON.StandardMaterial("paredeMaterial", scene);
            paredeMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/textura_parede.jpg", scene);

            paredeMaterial.diffuseTexture.uScale = 1; // Aumenta a escala horizontal da textura
            paredeMaterial.diffuseTexture.vScale = 1; // Aumenta a escala vertical da textura

            var leftWall = BABYLON.MeshBuilder.CreateBox("leftWall", { width: 0.1, height: 3.5, depth: 10 }, scene);
            leftWall.material = paredeMaterial;
            leftWall.position.x = -5;
            leftWall.position.y = 1;
            leftWall.checkCollisions = true;
            leftWall.physicsImpostor = new BABYLON.PhysicsImpostor(leftWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            var rightWall = BABYLON.MeshBuilder.CreateBox("rightWall", { width: 0.1, height: 3.5, depth: 10 }, scene);
            rightWall.material = paredeMaterial;
            rightWall.position.x = 5;
            rightWall.position.y = 1;
            rightWall.checkCollisions = true;
            rightWall.physicsImpostor = new BABYLON.PhysicsImpostor(rightWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            var backWall = BABYLON.MeshBuilder.CreateBox("backWall", { width: 10, height: 3.5, depth: 0.1 }, scene);
            backWall.material = paredeMaterial;
            backWall.position.z = 5;
            backWall.position.y = 1;
            backWall.checkCollisions = true;
            backWall.physicsImpostor = new BABYLON.PhysicsImpostor(backWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            var frontWall = BABYLON.MeshBuilder.CreateBox("frontWall", { width: 10, height: 3.5, depth: 0.1 }, scene);
            frontWall.material = paredeMaterial;
            frontWall.position.z = -5;
            frontWall.position.y = 1;
            frontWall.checkCollisions = true;
            frontWall.physicsImpostor = new BABYLON.PhysicsImpostor(frontWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            
            // Criar a textura "paisagem.jpg"
            if (!isDedicatedRoom) {
            var frontMaterial = new BABYLON.StandardMaterial("paredeMaterial", scene);
            frontMaterial.diffuseTexture = new BABYLON.Texture("../features/corridor/assets/paisagem.jpg", scene);

            frontMaterial.diffuseTexture.uScale = 1; // Aumenta a escala horizontal da textura
            frontMaterial.diffuseTexture.vScale = 1; // Aumenta a escala vertical da textura
            // Criar a frontDoor como uma parte recortada da frontWall
            var doorWidth = 4;
            var doorHeight = 2.5;
            var doorDepth = 0.1;
            var frontDoor = BABYLON.MeshBuilder.CreateBox("frontDoor", { width: doorWidth, height: doorHeight, depth: doorDepth }, scene);
            frontDoor.position.z = -4.95; // A posição z é a mesma da frontWall, mas um pouco mais à frente
            frontDoor.position.y = 1;
            frontDoor.position.x = 0; // Centralizando a porta na frontWall
            frontDoor.checkCollisions = true;
            frontDoor.physicsImpostor = new BABYLON.PhysicsImpostor(frontDoor, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            frontDoor.material = frontMaterial;

            frontDoor.actionManager = new BABYLON.ActionManager(scene);

            // Crie um gatilho para o evento de clique do mouse
            frontDoor.actionManager.registerAction(
            new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger, // Gatilho para o evento de clique do mouse
            function (evt) {
            // Ação a ser executada quando o clique ocorrer na porta
            console.log("Clique na porta detectado!");
            // Aqui você pode redirecionar para outra página, exibir informações, etc.
            // Por exemplo:
            window.location.href = routeHref('home');
            })); 
            }
                       
            var doorMaterial = new BABYLON.StandardMaterial("doorMaterial", scene);
            doorMaterial.diffuseTexture = new BABYLON.Texture("../features/corridor/assets/letreiro.jpg", scene);
            doorMaterial.diffuseTexture.vScale = 1;
            doorMaterial.diffuseTexture.uScale = 1;

            // A porta com a paisagem também recebe identificação de saída no corredor principal.
            if (!isDedicatedRoom) {
              const corridorExitSignBack = BABYLON.MeshBuilder.CreateBox(
                "corridorExitSignBack",
                { width: 1.45, height: 0.34, depth: 0.08 },
                scene
              );
              corridorExitSignBack.position = new BABYLON.Vector3(0, 2.44, -4.91);
              corridorExitSignBack.material = doorMaterial;
              corridorExitSignBack.isPickable = false;

              const addCorridorExitSignFace = (name, z, rotationY) => {
                const face = BABYLON.MeshBuilder.CreatePlane(
                  name,
                  { width: 1.35, height: 0.28, sideOrientation: BABYLON.Mesh.FRONTSIDE },
                  scene
                );
                face.position = new BABYLON.Vector3(0, 2.44, z);
                face.rotation.y = rotationY;
                face.isPickable = false;
                const texture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(face, 1024, 216);
                texture.uScale = -1;
                texture.uOffset = 1;
                const label = new BABYLON.GUI.TextBlock();
                label.text = "Saída";
                label.color = "white";
                label.fontFamily = "Arial";
                label.fontSize = 126;
                label.fontWeight = "bold";
                label.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
                label.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
                texture.addControl(label);
              };

              addCorridorExitSignFace("corridorExitSignInterior", -4.86, 0);
              addCorridorExitSignFace("corridorExitSignExterior", -4.96, Math.PI);
            }

            if (isDedicatedRoom) {
              const exitDoorHitbox = BABYLON.MeshBuilder.CreateBox(
                "libraryExitDoorHitbox",
                { width: 1.35, height: 2.2, depth: 0.25 },
                scene
              );
              exitDoorHitbox.position = new BABYLON.Vector3(0, 1.05, -4.67);
              const exitDoorHitMaterial = new BABYLON.StandardMaterial("libraryExitDoorHitMaterial", scene);
              exitDoorHitMaterial.alpha = 0;
              exitDoorHitbox.material = exitDoorHitMaterial;
              exitDoorHitbox.actionManager = new BABYLON.ActionManager(scene);
              exitDoorHitbox.actionManager.registerAction(
                new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => {
                  window.location.href = routeHref('corridor');
                })
              );

              const exitSignBack = BABYLON.MeshBuilder.CreateBox(
                "libraryExitSignBack",
                { width: 1.45, height: 0.34, depth: 0.08 },
                scene
              );
              exitSignBack.position = new BABYLON.Vector3(0, 2.32, -4.91);
              exitSignBack.material = doorMaterial;

              // Uma face fica voltada para dentro e outra para fora, sempre com o texto legível.
              const createExitSignFace = (name, position, rotationY) => {
                const signFace = BABYLON.MeshBuilder.CreatePlane(
                  name,
                  { width: 1.35, height: 0.28, sideOrientation: BABYLON.Mesh.FRONTSIDE },
                  scene
                );
                signFace.position = position;
                signFace.rotation.y = rotationY;
                signFace.isPickable = false;

                const texture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(signFace, 1024, 216);
                // A inversão horizontal deixa o texto legível em ambas as faces da placa.
                texture.uScale = -1;
                texture.uOffset = 1;
                const label = new BABYLON.GUI.TextBlock();
                label.text = "Saída";
                label.color = "white";
                label.fontFamily = "Arial";
                label.fontSize = 126;
                label.fontWeight = "bold";
                label.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
                label.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
                texture.addControl(label);
              };

              createExitSignFace(
                "libraryExitSignInterior",
                new BABYLON.Vector3(0, 2.32, -4.86),
                0
              );
              createExitSignFace(
                "libraryExitSignExterior",
                new BABYLON.Vector3(0, 2.32, -4.96),
                Math.PI
              );
            }

            if (!isDedicatedRoom) {
            var letreiroEsquerdo = BABYLON.MeshBuilder.CreateBox("leftDoor", { width: 0.1, height: .3, depth: 1.1 }, scene);
            letreiroEsquerdo.position.x = -4.95;
            letreiroEsquerdo.position.y = 2.35;
            letreiroEsquerdo.checkCollisions = true;
            //letreiroEsquerdo.physicsImpostor = new BABYLON.PhysicsImpostor(leftDoor, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            letreiroEsquerdo.material = doorMaterial; 

            var leftDoor = BABYLON.MeshBuilder.CreateBox("leftDoor", { width: 0.5, height: 3.1, depth: 1.1 }, scene);
            leftDoor.position.x = -5.1;
            leftDoor.position.y = 0.4;
            leftDoor.checkCollisions = true;
            leftDoor.physicsImpostor = new BABYLON.PhysicsImpostor(leftDoor, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            // Definir o material transparente
            var materialInvisivel = new BABYLON.StandardMaterial("materialInvisivel", scene);
            materialInvisivel.alpha = 0; // Configurar a transparência para 0 (totalmente transparente)
            leftDoor.material = materialInvisivel; 

            leftDoor.actionManager = new BABYLON.ActionManager(scene);

            // Crie um gatilho para o evento de clique do mouse
            leftDoor.actionManager.registerAction(
            new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger, // Gatilho para o evento de clique do mouse
            function (evt) {
            // Ação a ser executada quando o clique ocorrer na porta
            console.log("Clique na porta detectado!");
            // Aqui você pode redirecionar para outra página, exibir informações, etc.
            // Por exemplo:
            window.location.href = routeHref('library');
            })); 
            }

            if (isDedicatedRoom) {
              const backExitDoorPromise = BABYLON.SceneLoader.ImportMeshAsync(
                "",
                "../features/corridor/assets/",
                "porta.glb",
                scene
              );
              backExitDoorPromise.then((result) => {
                const doorMesh = result.meshes?.[0];
                if (!doorMesh) return;

                doorMesh.position = new BABYLON.Vector3(0, 0, -4.86);
                doorMesh.rotation = new BABYLON.Vector3(0, 0, 0);
                doorMesh.scaling = new BABYLON.Vector3(1, 1, 1);
                result.meshes.forEach((mesh) => { mesh.isPickable = false; });
              }).catch((error) => {
                console.error("Não foi possível carregar a porta de saída da biblioteca:", error);
              });
            }

            if (!isDedicatedRoom) {
            var letreiroDiretto = BABYLON.MeshBuilder.CreateBox("leftDoor", { width: 0.1, height: .3, depth: 1.1 }, scene);
            letreiroDiretto.position.x = 4.95;
            letreiroDiretto.position.y = 2.35;
            letreiroDiretto.checkCollisions = true;
            //letreiroDiretto.physicsImpostor = new BABYLON.PhysicsImpostor(leftDoor, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            letreiroDiretto.material = doorMaterial; 

            var rightDoor = BABYLON.MeshBuilder.CreateBox("rightDoor", { width: 0.3, height: 2, depth: 1.4 }, scene);
            rightDoor.position.x = 4.6;
            rightDoor.position.y = 1;
            rightDoor.checkCollisions = true;
            rightDoor.physicsImpostor = new BABYLON.PhysicsImpostor(rightDoor, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            // Definir o material transparente
            var materialInvisivel = new BABYLON.StandardMaterial("materialInvisivel", scene);
            materialInvisivel.alpha = 0; // Configurar a transparência para 0 (totalmente transparente)
            rightDoor.material = materialInvisivel;

            rightDoor.actionManager = new BABYLON.ActionManager(scene);

            // Crie um gatilho para o evento de clique do mouse
            rightDoor.actionManager.registerAction(
            new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger, // Gatilho para o evento de clique do mouse
            function (evt) {
            // Ação a ser executada quando o clique ocorrer na porta
            console.log("Clique na porta detectado!");
            // Aqui você pode redirecionar para outra página, exibir informações, etc.
            // Por exemplo:
            //window.location.href = "../features/learning/sala_de_aula_com_livro/sala_de_aula_livro_automacao.html";
            window.location.href = routeHref('laboratory');
            })); 
            }

           // Criar um plano para o letreiro
            var signWidth = 2;
            var signHeight = 1.8;
            var signDepth = 1;

            if (!isDedicatedRoom) {
            var signEsquerdo = BABYLON.MeshBuilder.CreatePlane("sign", { width: signWidth, height: signHeight }, scene);
            signEsquerdo.position.x = -4.85;
            signEsquerdo.position.y = 2.35;
            signEsquerdo.rotation = new BABYLON.Vector3(0, -Math.PI / 2, 0);
            signEsquerdo.checkCollisions = true;


            // Identificar este letreiro como a biblioteca do corredor.
            var advancedTextureEsquerdo = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(signEsquerdo);
            var textBlockEsquerdo = new BABYLON.GUI.TextBlock();
            textBlockEsquerdo.text = "Biblioteca";
            textBlockEsquerdo.color = "white";
            textBlockEsquerdo.fontSize = 85;
            textBlockEsquerdo.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
            textBlockEsquerdo.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
            advancedTextureEsquerdo.addControl(textBlockEsquerdo);
            
            var signDireito = BABYLON.MeshBuilder.CreatePlane("sign", { width: signWidth, height: signHeight }, scene);
            signDireito.position.x = 4.85;
            signDireito.position.y = 2.35;
            signDireito.rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);
            signDireito.checkCollisions = true;

            // Criar o texto 'Introdução à Programação'
            var advancedTextureDireito = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(signDireito);
            var textBlockDireito = new BABYLON.GUI.TextBlock();
            textBlockDireito.text = "Laboratórios";
            textBlockDireito.color = "white";
            // O novo letreiro é mais comprido que "Automação", então usa fonte menor para caber.
            textBlockDireito.fontSize = 62;
            textBlockDireito.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
            textBlockDireito.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
            advancedTextureDireito.addControl(textBlockDireito);
            }
            
            if (isLibraryRoom) {
                // Estante procedural: peças simples mantêm o modelo leve e fácil de ajustar no código.
                const shelfMaterial = new BABYLON.StandardMaterial("libraryShelfWhite", scene);
                shelfMaterial.diffuseColor = new BABYLON.Color3(0.94, 0.95, 0.96);
                shelfMaterial.specularColor = new BABYLON.Color3(0.18, 0.18, 0.18);

                const shelfBackMaterial = new BABYLON.StandardMaterial("libraryShelfBack", scene);
                shelfBackMaterial.diffuseColor = new BABYLON.Color3(0.82, 0.84, 0.85);

                const bookColors = [
                    new BABYLON.Color3(0.12, 0.25, 0.42), // azul-marinho
                    new BABYLON.Color3(0.12, 0.38, 0.34), // verde-petróleo
                    new BABYLON.Color3(0.55, 0.18, 0.20), // vinho
                    new BABYLON.Color3(0.78, 0.48, 0.12), // ocre
                    new BABYLON.Color3(0.28, 0.39, 0.25), // verde
                    new BABYLON.Color3(0.37, 0.27, 0.48), // roxo
                    new BABYLON.Color3(0.72, 0.30, 0.38)  // rosa queimado
                ];
                const bookPalette = bookColors.map((color, index) => {
                    const cover = new BABYLON.StandardMaterial(`libraryBookCover${index}`, scene);
                    cover.diffuseColor = color;
                    cover.specularColor = new BABYLON.Color3(0.08, 0.08, 0.08);

                    const spine = new BABYLON.StandardMaterial(`libraryBookSpine${index}`, scene);
                    spine.diffuseColor = new BABYLON.Color3(
                        Math.min(color.r * 1.18 + 0.04, 1),
                        Math.min(color.g * 1.18 + 0.04, 1),
                        Math.min(color.b * 1.18 + 0.04, 1)
                    );
                    spine.specularColor = new BABYLON.Color3(0.12, 0.12, 0.12);
                    return { cover, spine };
                });

                const bookDetailMaterial = new BABYLON.StandardMaterial("libraryBookDetail", scene);
                bookDetailMaterial.diffuseColor = new BABYLON.Color3(0.76, 0.64, 0.38);
                bookDetailMaterial.specularColor = BABYLON.Color3.Black();

                const shelfCenterX = 4.69;
                const shelfCenterY = 1.30;
                const shelfWidthZ = 2.75;
                const shelfHeight = 2.34;
                const shelfDepthX = 0.48;
                // A estante fica no lugar da porta Programação em Python, um pouco afastada da parede.
                const shelfRoot = new BABYLON.TransformNode("libraryBookshelfRoot", scene);
                shelfRoot.position = new BABYLON.Vector3(-4.54, shelfCenterY, 0);
                shelfRoot.rotation.y = Math.PI;

                const createShelfPart = (name, size, position, material) => {
                    const part = BABYLON.MeshBuilder.CreateBox(name, size, scene);
                    part.parent = shelfRoot;
                    part.position = new BABYLON.Vector3(
                        position.x - shelfCenterX,
                        position.y - shelfCenterY,
                        position.z
                    );
                    part.material = material;
                    part.isPickable = false;
                    return part;
                };

                // Laterais e tampos definem o contorno branco da estante.
                [-1, 1].forEach((side) => {
                    createShelfPart(
                        `libraryShelfSide${side}`,
                        { width: shelfDepthX, height: shelfHeight, depth: 0.075 },
                        { x: shelfCenterX, y: shelfCenterY, z: side * (shelfWidthZ / 2 - 0.0375) },
                        shelfMaterial
                    );
                });

                [0, shelfHeight - 0.07].forEach((offset, index) => {
                    createShelfPart(
                        `libraryShelfCap${index}`,
                        { width: shelfDepthX, height: 0.07, depth: shelfWidthZ },
                        { x: shelfCenterX, y: 0.13 + offset + 0.035, z: 0 },
                        shelfMaterial
                    );
                });

                // O painel traseiro claro dá profundidade sem esconder as lombadas dos livros.
                createShelfPart(
                    "libraryShelfBackPanel",
                    { width: 0.035, height: shelfHeight - 0.07, depth: shelfWidthZ - 0.15 },
                    { x: shelfCenterX + shelfDepthX / 2 - 0.025, y: shelfCenterY, z: 0 },
                    shelfBackMaterial
                );

                const shelfBottomY = 0.13;
                const shelfUsableHeight = shelfHeight - 0.14;
                const compartmentHeight = shelfUsableHeight / 4;
                for (let row = 1; row < 4; row += 1) {
                    const y = shelfBottomY + row * compartmentHeight;
                    createShelfPart(
                        `libraryShelfHorizontal${row}`,
                        { width: shelfDepthX, height: 0.055, depth: shelfWidthZ - 0.12 },
                        { x: shelfCenterX, y, z: 0 },
                        shelfMaterial
                    );
                }

                // Duas divisórias criam três colunas, como na referência enviada.
                [-1, 1].forEach((side) => {
                    createShelfPart(
                        `libraryShelfDivider${side}`,
                        { width: shelfDepthX, height: shelfHeight - 0.14, depth: 0.055 },
                        { x: shelfCenterX, y: shelfCenterY, z: side * 0.45 },
                        shelfMaterial
                    );
                });

                // Cada nicho recebe um pequeno conjunto determinístico de livros coloridos.
                const columnCenters = [-0.88, 0, 0.88];
                for (let row = 0; row < 4; row += 1) {
                    for (let column = 0; column < columnCenters.length; column += 1) {
                        const bookCount = 4 + ((row + column) % 2);
                        const bookWidths = Array.from({ length: bookCount }, (_, index) =>
                            0.105 + ((index + row + column) % 3) * 0.012
                        );
                        const groupWidth = bookWidths.reduce((total, width) => total + width, 0);
                        let cursorZ = columnCenters[column] - groupWidth / 2;

                        for (let index = 0; index < bookCount; index += 1) {
                            const bookWidth = bookWidths[index];
                            const bookHeight = 0.34 + ((index * 2 + row + column) % 4) * 0.035;
                            const baseY = row === 0
                                ? shelfBottomY + 0.07
                                : shelfBottomY + row * compartmentHeight + 0.0275;
                            const bookMaterials = bookPalette[(row * 5 + column * 2 + index) % bookPalette.length];
                            const bookCenterX = shelfCenterX - 0.095;
                            const bookCenterY = baseY + bookHeight / 2;
                            const bookCenterZ = cursorZ + bookWidth / 2;

                            createShelfPart(
                                `libraryBookCoverR${row}C${column}N${index}`,
                                { width: 0.19, height: bookHeight, depth: bookWidth },
                                {
                                    x: bookCenterX,
                                    y: bookCenterY,
                                    z: bookCenterZ
                                },
                                bookMaterials.cover
                            );

                            // A lombada recebe relevo claro, pequenas faixas e uma etiqueta.
                            createShelfPart(
                                `libraryBookSpineR${row}C${column}N${index}`,
                                { width: 0.009, height: bookHeight * 0.92, depth: bookWidth * 0.82 },
                                { x: bookCenterX - 0.0995, y: bookCenterY, z: bookCenterZ },
                                bookMaterials.spine
                            );
                            [0.12, 0.88].forEach((heightRatio, detailIndex) => {
                                createShelfPart(
                                    `libraryBookBandR${row}C${column}N${index}D${detailIndex}`,
                                    { width: 0.012, height: 0.012, depth: bookWidth * 0.68 },
                                    {
                                        x: bookCenterX - 0.105,
                                        y: baseY + bookHeight * heightRatio,
                                        z: bookCenterZ
                                    },
                                    bookDetailMaterial
                                );
                            });
                            createShelfPart(
                                `libraryBookLabelR${row}C${column}N${index}`,
                                { width: 0.012, height: 0.055, depth: bookWidth * 0.64 },
                                { x: bookCenterX - 0.105, y: baseY + bookHeight * 0.52, z: bookCenterZ },
                                bookDetailMaterial
                            );
                            cursorZ += bookWidth;
                        }
                    }
                }

                // A baia superior central é o atalho para o catálogo de livros de Python.
                const pythonBooksSection = BABYLON.MeshBuilder.CreateBox(
                    "pythonBooksSectionHitbox",
                    { width: shelfDepthX, height: compartmentHeight, depth: 0.84 },
                    scene
                );
                pythonBooksSection.position = new BABYLON.Vector3(
                    0,
                    shelfBottomY + compartmentHeight * 3 + compartmentHeight / 2 - shelfCenterY,
                    0
                );
                pythonBooksSection.parent = shelfRoot;
                const pythonBooksHitMaterial = new BABYLON.StandardMaterial("pythonBooksHitboxMaterial", scene);
                pythonBooksHitMaterial.alpha = 0;
                pythonBooksHitMaterial.disableDepthWrite = true;
                pythonBooksSection.material = pythonBooksHitMaterial;
                pythonBooksSection.isPickable = true;

                // A plaquinha fica no espaço livre acima dos livros daquela seção.
                const pythonBooksPlaqueBack = BABYLON.MeshBuilder.CreateBox(
                    "pythonBooksPlaqueBack",
                    { width: 0.035, height: 0.12, depth: 0.80 },
                    scene
                );
                pythonBooksPlaqueBack.parent = shelfRoot;
                pythonBooksPlaqueBack.position = new BABYLON.Vector3(4.445 - shelfCenterX, 2.335 - shelfCenterY, 0);
                const pythonBooksPlaqueMaterial = new BABYLON.StandardMaterial("pythonBooksPlaqueMaterial", scene);
                pythonBooksPlaqueMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.20, 0.38);
                pythonBooksPlaqueMaterial.specularColor = new BABYLON.Color3(0.16, 0.16, 0.16);
                pythonBooksPlaqueBack.material = pythonBooksPlaqueMaterial;
                pythonBooksPlaqueBack.isPickable = false;

                const pythonBooksPlaque = BABYLON.MeshBuilder.CreatePlane(
                    "pythonBooksPlaque",
                    { width: 0.76, height: 0.105 },
                    scene
                );
                pythonBooksPlaque.parent = shelfRoot;
                pythonBooksPlaque.position = new BABYLON.Vector3(4.42 - shelfCenterX, 2.335 - shelfCenterY, 0);
                pythonBooksPlaque.rotation.y = -Math.PI / 2;
                const pythonBooksPlaqueTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(
                    pythonBooksPlaque,
                    1024,
                    144
                );
                // Espelha a textura para o texto ficar legível de frente para quem entra na biblioteca.
                pythonBooksPlaqueTexture.uScale = -1;
                pythonBooksPlaqueTexture.uOffset = 1;
                const pythonBooksPlaqueText = new BABYLON.GUI.TextBlock();
                pythonBooksPlaqueText.text = "Livros de Python";
                pythonBooksPlaqueText.color = "white";
                pythonBooksPlaqueText.fontFamily = "Arial";
                pythonBooksPlaqueText.fontSize = 72;
                pythonBooksPlaqueText.fontWeight = "bold";
                pythonBooksPlaqueText.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
                pythonBooksPlaqueText.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
                pythonBooksPlaqueTexture.addControl(pythonBooksPlaqueText);
                pythonBooksPlaque.isPickable = true;

                const openPythonBooks = () => {
                    window.location.href = routeHref("pythonBook");
                };
                [pythonBooksSection, pythonBooksPlaque].forEach((mesh) => {
                    mesh.actionManager = new BABYLON.ActionManager(scene);
                    mesh.actionManager.registerAction(
                        new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, openPythonBooks)
                    );
                    mesh.actionManager.registerAction(
                        new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPointerOverTrigger, () => {
                            canvas.style.cursor = "pointer";
                        })
                    );
                    mesh.actionManager.registerAction(
                        new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPointerOutTrigger, () => {
                            canvas.style.cursor = "default";
                        })
                    );
                });
            }

            if (isLibraryRoom || isLaboratoryRoom) {
                // Cada sala tem sua galeria própria, com os mesmos quadros e posições.
                const portraits = isLibraryRoom
                    ? [
                        { name: "BILL GATES", area: "SOFTWARE", image: "bill-gates.png", x: -2.45 },
                        { name: "STEPHEN HAWKING", area: "FÍSICA TEÓRICA", image: "stephen-hawking.png", x: 0 },
                        { name: "NIKOLA TESLA", area: "ENGENHARIA ELÉTRICA", image: "nikola-tesla.png", x: 2.45 }
                    ]
                    : [
                        { name: "ELON MUSK", area: "TECNOLOGIA", image: "elon-musk.png", x: -2.45 },
                        { name: "ALAN TURING", area: "COMPUTAÇÃO", image: "alan-turing.png", x: 0 },
                        { name: "PROFESSOR GIRAFALES", area: "EDUCAÇÃO", image: "professor-girafales.png", x: 2.45 }
                    ];

                portraits.forEach((portrait, index) => {
                    const frameMaterial = new BABYLON.StandardMaterial(`portraitFrameMaterial${index}`, scene);
                    frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
                    frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

                    const frame = BABYLON.MeshBuilder.CreateBox(`portraitFrame${index}`, {
                        width: 1.56,
                        height: 2.18,
                        depth: 0.08
                    }, scene);
                    frame.position = new BABYLON.Vector3(portrait.x, 1.53, 4.92);
                    frame.material = frameMaterial;
                    frame.isPickable = false;

                    const pictureMaterial = new BABYLON.StandardMaterial(`portraitMaterial${index}`, scene);
                    pictureMaterial.diffuseTexture = new BABYLON.Texture(
                        `../features/corridor/assets/portraits/${portrait.image}`,
                        scene
                    );
                    pictureMaterial.specularColor = BABYLON.Color3.Black();

                    const picture = BABYLON.MeshBuilder.CreatePlane(`portrait${index}`, {
                        width: 1.42,
                        height: 2.02
                    }, scene);
                    picture.position = new BABYLON.Vector3(portrait.x, 1.53, 4.865);
                    picture.material = pictureMaterial;
                    picture.isPickable = false;

                    const plaque = BABYLON.MeshBuilder.CreateBox(`portraitPlaque${index}`, {
                        width: 1.56,
                        height: 0.46,
                        depth: 0.08
                    }, scene);
                    plaque.position = new BABYLON.Vector3(portrait.x, 0.27, 4.92);
                    plaque.material = frameMaterial;
                    plaque.isPickable = false;

                    const plaqueTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(plaque);
                    const caption = new BABYLON.GUI.TextBlock();
                    caption.text = portrait.name + "\n" + portrait.area;
                    caption.color = "white";
                    caption.fontFamily = "Arial";
                    caption.fontSize = portrait.name.length > 16 ? 22 : 27;
                    caption.fontWeight = "bold";
                    caption.textWrapping = true;
                    caption.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
                    caption.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
                    plaqueTexture.addControl(caption);
                });
            } else {
                const posterImages = [
                    { name: "windowMesh", image: "portrait-albert-einstein.png", x: 0 },
                    { name: "windowMesh1", image: "portrait-steve-jobs.png", x: -2.5 },
                    { name: "windowMesh2", image: "portrait-dr-brown.png", x: 2.5 }
                ];

                posterImages.forEach((poster) => {
                    // Use a mesma moldura escura das galerias da Biblioteca e dos Laboratórios.
                    const frameMaterial = new BABYLON.StandardMaterial(`${poster.name}FrameMaterial`, scene);
                    frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
                    frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

                    const frame = BABYLON.MeshBuilder.CreateBox(`${poster.name}Frame`, {
                        width: 1.56,
                        height: 2.18,
                        depth: 0.08
                    }, scene);
                    frame.position = new BABYLON.Vector3(poster.x, 1.53, 4.92);
                    frame.material = frameMaterial;
                    frame.isPickable = false;

                    const posterMaterial = new BABYLON.StandardMaterial(`${poster.name}Material`, scene);
                    posterMaterial.diffuseTexture = new BABYLON.Texture(`../assets/shared/${poster.image}`, scene);
                    const posterMesh = BABYLON.MeshBuilder.CreatePlane(poster.name, { width: 1.42, height: 2.02 }, scene);
                    posterMesh.position = new BABYLON.Vector3(poster.x, 1.53, 4.865);
                    posterMesh.material = posterMaterial;
                    posterMesh.isPickable = false;
                });
            }

            var ceilingMaterial = new BABYLON.StandardMaterial("ceilingMaterial", scene);
            ceilingMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/teto.jpg", scene);
            ceilingMaterial.diffuseTexture.uScale = 20; // Aumenta a escala horizontal da textura
            ceilingMaterial.diffuseTexture.vScale = 20; // Aumenta a escala vertical da textura

            var ceiling = BABYLON.MeshBuilder.CreateBox("ceiling", { width: 10, height: 0.1, depth: 10 }, scene);
            ceiling.position.y = 2.7; // Posicione acima das paredes
            ceiling.checkCollisions = true;
            ceiling.physicsImpostor = new BABYLON.PhysicsImpostor(ceiling, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            ceiling.material = ceilingMaterial;

          
            var camera = new BABYLON.FreeCamera("camera", new BABYLON.Vector3(0, 1.4, -3.5), scene);
            //camera.attachControl(canvas, true);
            camera.checkCollisions = true;
            camera.applyGravity = false;
            //camera.fov = 1.5; // Reduza o campo de visão para manter a câmera pequena
                        
            // Configuração inicial
            var cameraSpeed = 0.03; // Defina a velocidade do movimento da câmera
            var cameraMoveDirection = new BABYLON.Vector3(0, 0, 0);
            var cameraMoveEnabled = true; // Habilitar/desabilitar movimentação da câmera
            var cameraRotationSensitivity = 0.001; // Sensibilidade da rotação horizontal da câmera
            var isDragging = false; // Variável para indicar se o mouse está arrastando
            var collidableObjects = []; // Array para armazenar objetos colidíveis (paredes, portas, etc.)

            // Adicione os objetos colidíveis ao array collidableObjects
            //collidableObjects.push(ceiling,leftWall,backWall,rightDoor,leftDoor,windowMesh,windowMesh1,windowMesh2); // Adicione todos os objetos colidíveis à lista
            
             // Create an invisible sphere to represent the camera's collision shape
            var cameraBox = BABYLON.MeshBuilder.CreateSphere("cameraBox", { diameter: 1 }, scene);
            cameraBox.position = camera.position; // Set the cameraBox position to match the camera
            cameraBox.isVisible = false; // Hide the cameraBox from rendering
            cameraBox.physicsImpostor = new BABYLON.PhysicsImpostor(cameraBox, BABYLON.PhysicsImpostor.SphereImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            // Function to check collisions and apply smooth movement
            function checkCollisions() {
                if (!cameraMoveEnabled) return;

                var newPos = camera.position.add(cameraMoveDirection.multiplyByFloats(cameraSpeed, cameraSpeed, cameraSpeed));
                var ray = new BABYLON.Ray(camera.position, cameraMoveDirection, cameraSpeed);
                var hit = scene.pickWithRay(ray, function (mesh) {
                    return collidableObjects.indexOf(mesh) !== -1;
                });

                if (hit.hit) {
                    // Collision detected, don't allow movement
                    cameraMoveDirection.set(0, 0, 0);
                }

                // Restrict camera movement within the boundaries of the ground
                var groundHalfWidth = ground.scaling.x * 3.5;
                var groundHalfHeight = ground.scaling.z * 3.5;

                // Clamp the camera position within the ground boundaries
                newPos.x = Math.min(Math.max(newPos.x, -groundHalfWidth), groundHalfWidth);
                newPos.z = Math.min(Math.max(newPos.z, -groundHalfHeight), groundHalfHeight);

                camera.position.copyFrom(newPos);
                }

              // Evento de teclado para controlar a movimentação da câmera
              scene.onKeyboardObservable.add(function (kbInfo) {
                  var keyCode = kbInfo.event.key;

                  // Calcula a direção do movimento da câmera com base na rotação
                  var cameraDirection = camera.getDirection(BABYLON.Axis.Z);
                  var cameraMoveDirection = new BABYLON.Vector3(cameraDirection.x, 0, cameraDirection.z);

                  if (keyCode === "ArrowUp" || keyCode === "w") {
                    camera.position.addInPlace(cameraMoveDirection.multiplyByFloats(cameraSpeed, cameraSpeed, cameraSpeed));
                  } else if (keyCode === "ArrowDown" || keyCode === "s") {
                    camera.position.addInPlace(cameraMoveDirection.multiplyByFloats(-cameraSpeed, -cameraSpeed, -cameraSpeed));
                  } else if (keyCode === "ArrowLeft" || keyCode === "a") {
                    var cameraSideDirection = camera.getDirection(BABYLON.Axis.X);
                    camera.position.addInPlace(cameraSideDirection.multiplyByFloats(-cameraSpeed, -cameraSpeed, -cameraSpeed));
                  } else if (keyCode === "ArrowRight" || keyCode === "d") {
                    var cameraSideDirection = camera.getDirection(BABYLON.Axis.X);
                    camera.position.addInPlace(cameraSideDirection.multiplyByFloats(cameraSpeed, cameraSpeed, cameraSpeed));
                  }
                  cameraMoveEnabled = cameraMoveDirection.lengthSquared() > 0;
            });

            

              // Evento para parar o movimento da câmera quando a tecla é liberada
              window.addEventListener("keyup", function (event) {
                      var keyCode = event.key;

                    if ((keyCode === "ArrowUp" || keyCode === "w") && cameraMoveDirection.z === 1) {
                        cameraMoveDirection.z = 0;
                    } else if ((keyCode === "ArrowDown" || keyCode === "s") && cameraMoveDirection.z === -1) {
                        cameraMoveDirection.z = 0;
                    } else if ((keyCode === "ArrowLeft" || keyCode === "a") && cameraMoveDirection.x === -1) {
                        cameraMoveDirection.x = 0;
                    } else if ((keyCode === "ArrowRight" || keyCode === "d") && cameraMoveDirection.x === 1) {
                        cameraMoveDirection.x = 0;
                    }

                    // Habilitar o movimento da câmera somente se a velocidade for maior que zero
                    cameraMoveEnabled = cameraMoveDirection.lengthSquared() > 0;
            });          
          
              // Controle de rotação horizontal da câmera com o mouse
              // Evento de clique do mouse (quando o usuário pressiona ou solta o botão do mouse)
              var onPointerDown = function (evt) {
                if (evt.button === 0) {
                  isDragging = true; // Começa o arraste do mouse quando o botão esquerdo é pressionado
                }
              };

              var onPointerUp = function (evt) {
                if (evt.button === 0) {
                  isDragging = false; // Para o arraste do mouse quando o botão esquerdo é solto
                }
              };

              // Evento de movimento do mouse (quando o usuário arrasta o mouse)
              var onPointerMove = function (evt) {
                if (isDragging) {
                  // Calcula a mudança horizontal do mouse
                  var deltaX = evt.movementX || evt.mozMovementX || evt.webkitMovementX || 0;

                  // Atualiza a rotação horizontal da câmera
                  camera.rotation.y -= deltaX * cameraRotationSensitivity;
                }
              };

              // Adiciona os eventos de clique e movimento do mouse à janela (window)
              window.addEventListener("pointerdown", onPointerDown);
              window.addEventListener("pointerup", onPointerUp);
              window.addEventListener("pointermove", onPointerMove); 

              // Registro da função de verificação de colisões no loop de renderização da cena
              scene.onBeforeRenderObservable.add(checkCollisions);

                                 

            //Create GUI
            var advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
            
            // Criar um painel para conter o texto            
                  


            /* const advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
            
            const panel = new BABYLON.GUI.StackPanel();
            panel.width = "220px";
            panel.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
            panel.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
            advancedTexture.addControl(panel); */
                    
           /*  const header = new BABYLON.GUI.TextBlock();
            header.text = "Material Properties";
            header.height = "20px";
            header.color = "white";
            panel.addControl(header); */
            
            /* const addSlider = (
                text,
                min,
                max,
                value,
                onValueChanged
            ) => {
                const textBlock = new BABYLON.GUI.TextBlock();
                textBlock.height = "20px";
                textBlock.text = text + value;
                panel.addControl(textBlock);
                const slider = new BABYLON.GUI.Slider();
                slider.minimum = min;
                slider.maximum = max;
                slider.value = value;
                slider.height = "20px";
                slider.onValueChangedObservable.add(function (value) {
                onValueChanged(value);
                textBlock.text = text + value.toFixed(2);
                });
                panel.addControl(slider);
            }; */
            
            /* addSlider("Metallic: ", 0, 1, pbr.metallic, (value) => {
                pbr.metallic = value;
            });
            addSlider("Roughness: ", 0, 1, pbr.roughness, (value) => {
                pbr.roughness = value;
            });
            addSlider("Alpha: ", 0, 1, pbr.alpha, (value) => {
                pbr.alpha = value;
            }); */
                      
                       
            /* let counter = 0;
            let a = 0;
            scene.registerBeforeRender(() => {
                counter += 0.01;
                iff.forEach((iff, index) => {
                iff.rotation.y = counter / 2;
                //iff.rotation.z = counter / 2;
                });
                a += 0.005;
                            
                pbr.subSurface.tintColor.g = Math.sin(a) * 0.5 + 0.5;
                pbr.subSurface.tintColor.b = pbr.subSurface.tintColor.g;
            });  */
            
            

            return scene;
          };

      var scene = createScene();
      engine.runRenderLoop(function () {
        scene.render();
      });

      window.addEventListener("resize", function () {
        engine.resize();
      });
    });
