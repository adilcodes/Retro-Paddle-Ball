## Phaser Learning Notes
----------

- **Phaser.Game**: The main game instance that holds configuration and manages scenes.

- **Scenes**: Logical divisions of your game (menu, level, shop) that contain game objects and have their own methods.

- **this.load.image**: Load an image (e.g., this.load.image('sky', 'assets/sky.png');) (we use this in preload function).

- **this.add**: A common method within scenes to create game objects like text or images (e.g., this.add.text(), this.add.image()).

- **this.add.image()**: Adds an image to the scene, positioned by its center by default (e.g., this.add.image(400, 300, 'sky')).
    - **this.add.image**: This indicates that you are adding a new image Game Object to the current scene. In Phaser, this typically refers to the current Scene instance.
    - **(400, 300)**: These are the x and y coordinates where the image will be positioned on the game canvas.
    - **'sky'**: This is the asset key, a string identifier used to reference the image you want to display.

- **Physics Methods**: Integrates with physics engines (like Matter.js or Arcade Physics) for realistic movement and collisions.
    - **this.physics.add.sprite()**: Creates a sprite with physics properties.

- **this.physics**: This means we're using the Arcade Physics system, but before we can do that we need to add it to our Game Config to tell Phaser our game requires it.

- **objectVariable.setDisplaySize(w, h)**: Set the visual size of a game object -- OR -- Adjusts the displayed width and height of a Game Object.
    - Calling this method will automatically change the object's scaleX and scaleY properties internally to match the provided display dimensions.

- **objectVariable.setCollideWorldBounds(true)**: is used to make a physics-enabled game object collide with the edges of the game world. When setCollideWorldBounds(true) is called, the game object's physics body will automatically stop when it reaches any of the four edges of the game world (top, bottom, left, and right). This is commonly used to prevent the player or other game elements from leaving the visible game area.

- **this.physics.add.collider(objectsA, objectsB, collideCallback, processCallback, callbackContext)**: is a method used to enable collision detection between two physics-enabled objects or groups within the Arcade Physics system.
    - **objectsA**: The first object or group involved in the collision check.
    - **objectsB**: The second object or group involved in the collision check.
    - **collideCallback (optional)**:A function to be executed when a collision occurs between objectsA and objectsB. This function receives the two colliding objects as arguments.
    - **processCallback (optional)**: A function to be executed before the collideCallback is called. This function also receives the two colliding objects and must return true to proceed with the collision resolution and collideCallback, or false to discard the collision.

- **this.add.text(x, y, text, style)**: is used to create text objects and add them to the game scene. It can  render static or dynamic text on the screen.

- **this.input.keyboard.createCursorKeys()**: is a method used to easily set up and access the standard cursor keys (Up, Down, Left, Right) as well as the Space and Shift keys. When this method is called, it returns an object containing references to these specific Key objects. Each Key object has properties like isDown (boolean, true if the key is currently pressed) and events like onDown and onUp that can be used to trigger actions when the key state changes. (e.g., cursors = this.input.keyboard.createCursorKeys();)

- **this.physics.add.staticGroup()**: used to create a Static Physics Game Objects Group.
    - It is specifically part of the Arcade Physics system, not Matter.js.
    - **Static Physics Bodies**: Unlike dynamic physics bodies, which are affected by forces like gravity, velocity, and collisions with other objects, static bodies remain fixed in position and are not influenced by these forces. They have a position and a size but do not move.
    - **Groups**: Groups are a way to organize and manage multiple game objects (like sprites, images, etc.) as a single entity. Instead of dealing with each game object individually, you can put them into a group, and then manipulate them all together.
    **Purpose of staticGroup()**: By using this.physics.add.staticGroup(), you're creating a group specifically designed to hold static physics-enabled game objects.
    - These objects are typically used for things like walls, platforms, or obstacles, where you want them to be part of the physics world but they don’t need to move (they're immovable).
    - **Imp Points**: 
        - A physics body gives your game object:
            - shape
            - collisions
            - ability to interact with other physics bodies
        - Static means:
            - they do not move
            - they ignore forces
            - they have infinite mass
            - collisions affect other bodies but not them
        - Even if an object does not move (static), it still affects dynamic objects that hit it.
        - Static objects don’t move, but:
            - they block other objects
            - they are used to compute collision responses
        So they must be inside the physics world.

- **setOrigin**: In Phaser 3 all Game Objects are positioned based on their center by default. The code: this.add.image(0, 0, 'sky').setOrigin(0, 0) would reset the drawing position of the image to the top-left. In Phaser 2, this was achieved via the anchor property, but in Phaser 3, it's the originX and originY properties instead.

- **Order Of Objects**:  The order in which game objects are displayed matches the order in which you create them. So if you wish to place a star sprite above the sky background, you would need to ensure that it was added as an image second, after the sky image.

- **Scene's Display List**: The Scene Display List in Phaser is a core system that manages the rendering order and hierarchy of all Game Objects within a specific Scene. Every Scene has its own independent Display List.
    - **Automatic Management**: When you use this.add.image(), this.add.sprite(), etc., Phaser automatically adds the new object to the scene's Display List.
    - **Access**: The Display List for a scene is accessed via this.children within the scene's code.
    - **Manipulating the Display List**: 
        - You can change the position of a Game Object within the Display List using built-in methods like: **sendToBack(), moveDown(), bringToTop(), moveUp(), swap(), etc**.

- **Camera System**: The Scene itself has no fixed size and extends infinitely in all directions. The Camera system controls your view into the Scene and you can move and zoom the active camera as required.

- **refreshBody()**: The refreshBody() function is used to manually synchronize a physics body's position and size with its parent Game Object.
    - If you change the position or scale of a static body after it has been created, you must call the refreshBody() method, to update the physics body's position and size to match the new visual coordinates.

- **Physics Bodies In Arcade Physics**: In Arcade Physics there are two types of physics bodies: Dynamic and Static.
    - **Dynamic Body**: A dynamic body is one that can move around via forces such as velocity or acceleration. It can bounce and collide with other objects and that collision is influenced by the mass of the body and other elements.
    - **Static Body**: In stark contrast, a Static Body simply has a position and a size. It isn't touched by gravity, you cannot set velocity on it and when something collides with it, it never moves. Static by name, static by nature. And perfect for the ground and platforms that we're going to let the player run around on.

- **Physics Group**: A Physics Group will automatically create physics enabled children.

- **this.physics.pause()**: method in a Phaser 3 scene is used to pause the entire physics simulation for that specific scene. This stops all physics bodies from moving, colliding, or being affected by gravity.

- **this.physics.resume()**: To resume the physics simulation in the scene.

- **this.game.pause()**: If you want to pause everything in the game, including input events, animations, and the main game loop, you can use the game.pause() method.
    - In any Scene, access the game instance and pause everything.


<!-- 
    Things to read:
        1- this.scale
        2- setInteractive
        3- Events
        4- rectangle (shapes) 
-->

<!-- 
    Code Things to understand:
        1- Game Scene Left To Study
        2- In config: physics, scale.
        3- this.input.keyboard.on("keydown-P", f)
        4- .call(this) in Js
-->

<!-- 
    In React, it's important to clean up any resources that were created or initialized during the component's lifecycle to prevent memory leaks and other potential issues when the component unmounts. So Phaser needs to be destroyed on unmount
-->

### GPT Chat:
[Open Link](https://chatgpt.com/share/6939457f-39d0-8000-87c3-2e6bbce5be33)