import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Phaser from 'phaser';
import styled from 'styled-components';

const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const GameTitle = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 20px;
  color: var(--color-primary);
  font-weight: 600;
  letter-spacing: 1px;
  text-align: center;
`;

const GameDescription = styled.p`
  max-width: 800px;
  text-align: center;
  margin-bottom: 30px;
  color: var(--color-text);
  font-family: 'Georgia', serif;
  font-size: 1.2rem;
`;

const GameLayout = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: center;
  gap: 30px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 1100px) {
    flex-direction: column;
    align-items: center;
  }
`;

const GameInstructionsPanel = styled.div`
  flex: 0 0 320px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  
  @media (max-width: 1100px) {
    flex: 1;
    width: 100%;
    max-width: 800px;
    margin-top: 30px;
  }
`;

const GameCanvasContainer = styled.div`
  border: 4px solid var(--color-primary);
  border-radius: 10px;
  overflow: hidden;
  margin-left: 20px;
  box-shadow: var(--shadow-medium);
  order: 2;
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 25px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: 1100px) {
    margin-left: 0;
    order: 1;
  }
`;

const ControlsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 20px;
  width: 100%;
`;

const ControlBox = styled.div`
  background-color: var(--color-secondary);
  padding: 16px;
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
  border-left: 3px solid var(--color-primary);
`;

const ControlTitle = styled.h3`
  color: var(--color-primary);
  font-weight: bold;
  margin-bottom: 15px;
  text-align: center;
  font-family: 'Trebuchet MS', sans-serif;
`;

const ControlsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  text-align: center;
`;

const ControlButton = styled.div`
  background-color: var(--color-accent);
  padding: 8px;
  border-radius: 4px;
  color: var(--color-primary);
  font-weight: bold;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
  }
`;

const FeaturesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  max-width: 1000px;
  width: 100%;
  margin-top: 30px;
`;

const FeatureBox = styled.div`
  background-color: var(--color-accent);
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  border-top: 2px solid var(--color-primary);
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const FeatureIcon = styled.div`
  color: var(--color-primary);
  font-size: 1.3rem;
  margin-bottom: 10px;
`;

const FeatureTitle = styled.h3`
  color: var(--color-primary);
  font-weight: bold;
  margin-bottom: 6px;
  font-size: 1.1rem;
  font-family: 'Trebuchet MS', sans-serif;
`;

const FeatureDescription = styled.p`
  font-size: 0.9rem;
  color: var(--color-text);
  line-height: 1.5;
  font-family: 'Georgia', serif;
`;

const GameWorld = () => {
  const navigate = useNavigate();
  const gameRef = useRef<Phaser.Game | null>(null);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gameRef.current) {
      return;
    }

    // Game configuration
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: 'game-container',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 350, x: 0 },
          debug: false
        }
      },
      scene: {
        preload: preload,
        create: create,
        update: update
      }
    };

    // Create a new Phaser game instance
    gameRef.current = new Phaser.Game(config);

    // Game variables
    let player: Phaser.Physics.Arcade.Sprite;
    let platforms: Phaser.Physics.Arcade.StaticGroup;
    let cursors: Phaser.Types.Input.Keyboard.CursorKeys;
    let projectZones: Phaser.Physics.Arcade.StaticGroup;
    let projectTexts: Phaser.GameObjects.Text[] = [];
    let projectHelpText: Phaser.GameObjects.Text;
    let jumpKeyJustPressed: boolean = false; // Track jump key press state

    // Define game functions
    function preload(this: Phaser.Scene) {
      // Load assets with improved visuals
      this.load.image('sky', 'https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/skies/deep-space.jpg');
      this.load.image('ground', 'https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/sprites/platform.png');
      this.load.image('project', 'https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/sprites/gem.png');
      this.load.spritesheet('dude', 'https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/sprites/dude.png', 
        { frameWidth: 32, frameHeight: 48 }
      );
    }

    function create(this: Phaser.Scene) {
      // Background with tiling and scrolling effect
      const bg = this.add.tileSprite(0, 0, 800, 600, 'sky')
        .setOrigin(0, 0)
        .setScrollFactor(0, 0);
      
      // Add some ambiance with a subtle scroll effect
      this.events.on('update', function() {
        bg.tilePositionX += 0.1;
      });

      // Make platforms have a distinct color
      platforms = this.physics.add.staticGroup();
      const platformColor = 0x44aa44; // Green platforms
      
      // Bottom platform
      const bottomPlatform = platforms.create(400, 580, 'ground');
      bottomPlatform.setScale(2, 1).refreshBody();
      bottomPlatform.setTint(platformColor);
      
      // Add other platforms with the same styling
      const platformConfigs = [
        { x: 650, y: 480, scaleX: 1, scaleY: 1 },
        { x: 100, y: 400, scaleX: 1, scaleY: 1 },
        { x: 370, y: 340, scaleX: 0.6, scaleY: 1 },
        { x: 680, y: 250, scaleX: 0.5, scaleY: 1 },
        { x: 70, y: 220, scaleX: 0.5, scaleY: 1 }
      ];
      
      platformConfigs.forEach(config => {
        const plat = platforms.create(config.x, config.y, 'ground');
        if (config.scaleX !== 1 || config.scaleY !== 1) {
          plat.setScale(config.scaleX, config.scaleY).refreshBody();
        }
        plat.setTint(platformColor);
      });

      // Player with particles for jump effects
      player = this.physics.add.sprite(400, 500, 'dude');
      player.setBounce(0.2);
      player.setCollideWorldBounds(true);
      player.setData('canDoubleJump', false);
      
      // Player animations
      this.anims.create({
        key: 'left',
        frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
      });

      this.anims.create({
        key: 'turn',
        frames: [{ key: 'dude', frame: 4 }],
        frameRate: 20
      });

      this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
        frameRate: 10,
        repeat: -1
      });
      
      // Animated project gems (make them pulse/glow)
      projectZones = this.physics.add.staticGroup();
      
      // Discord Bot Project (left side)
      const project1 = projectZones.create(70, 170, 'project').setScale(0.5).refreshBody();
      project1.setData('projectId', 1);
      project1.setTint(0x4488ff); // Blue tint for Discord Bot
      
      // Zone AI Project (right side)
      const project2 = projectZones.create(680, 200, 'project').setScale(0.5).refreshBody();
      project2.setData('projectId', 2);
      project2.setTint(0xff44ff); // Purple tint for Zone AI
      
      // Add pulsing animation to project gems
      this.tweens.add({
        targets: [project1, project2],
        scale: 0.6,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      
      // Add text labels for projects - improved visibility
      projectTexts.push(this.add.text(20, 130, 'Discord Bot', { 
        fontSize: '16px', 
        color: '#ffffff',
        backgroundColor: '#000000',
        padding: { x: 8, y: 4 }
      }));
      
      projectTexts.push(this.add.text(630, 160, 'Zone AI', { 
        fontSize: '16px', 
        color: '#ffffff',
        backgroundColor: '#000000',
        padding: { x: 8, y: 4 }
      }));
      
      // Help text at the bottom with improved styling
      projectHelpText = this.add.text(400, 550, 'Use arrow keys to move, press SPACE near a project to view details', { 
        fontSize: '16px', 
        color: '#ffffff',
        backgroundColor: '#000000',
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5, 0.5);

      // Input
      cursors = this.input.keyboard?.createCursorKeys() || {} as Phaser.Types.Input.Keyboard.CursorKeys;

      // Colliders
      this.physics.add.collider(player, platforms);
      
      // Custom interaction with project zones
      this.physics.add.overlap(
        player, 
        projectZones, 
        (obj1, obj2) => {
          const projectZone = obj2 as unknown as Phaser.GameObjects.GameObject;
          handleProjectInteraction(undefined, projectZone);
        }, 
        undefined, 
        this
      );
    }

    function update(this: Phaser.Scene) {
      // Track if jump key was just pressed this frame
      jumpKeyJustPressed = Phaser.Input.Keyboard.JustDown(cursors.up!);
      
      // Player movement - increased movement speed
      if (cursors.left?.isDown) {
        player.setVelocityX(-180); // Faster horizontal movement
        player.anims.play('left', true);
      } else if (cursors.right?.isDown) {
        player.setVelocityX(180); // Faster horizontal movement
        player.anims.play('right', true);
      } else {
        player.setVelocityX(0);
        player.anims.play('turn');
      }

      // Improved jumping with reliable double jump
      if (player.body) {
        // If touching ground, enable jumping
        if (player.body.touching.down) {
          player.setData('canDoubleJump', true);
          
          // Jump when up key is pressed
          if (cursors.up?.isDown) {
            player.setVelocityY(-450);
            
            // Flash the player briefly to indicate jump
            this.tweens.add({
              targets: player,
              alpha: 0.7,
              duration: 100,
              yoyo: true,
            });
          }
        } 
        // Allow double jump if in air, have double jump available, and key was just pressed
        else if (player.getData('canDoubleJump') && jumpKeyJustPressed) {
          player.setVelocityY(-400);
          player.setData('canDoubleJump', false);
          
          // Flash the player with different color for double jump
          this.tweens.add({
            targets: player,
            alpha: 0.5,
            duration: 150,
            yoyo: true,
          });
        }
      }
    }

    function handleProjectInteraction(
      _: any, 
      projectZone: Phaser.GameObjects.GameObject
    ) {
      // Display hint when near a project
      projectHelpText.setText('Press SPACE to view project details');
      
      // Check for space key to interact
      if (cursors.space?.isDown) {
        const projectId = projectZone.getData('projectId');
        
        // Use the navigate function to go to the project page
        if (projectId === 1) {
          gameRef.current?.destroy(true);
          navigate('/project1');
        } else if (projectId === 2) {
          gameRef.current?.destroy(true);
          navigate('/project2');
        }
      }
    }

    // Cleanup when component unmounts
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [navigate]);

  return (
    <GameContainer>
      <GameTitle>My Projects Adventure</GameTitle>
      <GameDescription>
        Navigate through this retro-style world to discover my projects!
        Use arrow keys to move and jump, and press SPACE to interact with project gems.
      </GameDescription>
      
      <GameLayout>
        <GameInstructionsPanel>
          <ControlsContainer>
            <ControlBox>
              <ControlTitle>Movement Controls</ControlTitle>
              <ControlsGrid>
                <div></div>
                <ControlButton>↑</ControlButton>
                <div></div>
                <ControlButton>←</ControlButton>
                <ControlButton>↓</ControlButton>
                <ControlButton>→</ControlButton>
              </ControlsGrid>
            </ControlBox>
            
            <ControlBox>
              <ControlTitle>Action Controls</ControlTitle>
              <ControlsGrid>
                <ControlButton>SPACE</ControlButton>
              </ControlsGrid>
            </ControlBox>
          </ControlsContainer>
          
          <FeatureBox>
            <FeatureIcon><i className="fas fa-gamepad"></i></FeatureIcon>
            <FeatureTitle>Platform Gameplay</FeatureTitle>
            <FeatureDescription>Jump between platforms to reach each project marker in this 2D game world.</FeatureDescription>
          </FeatureBox>
          
          <FeatureBox>
            <FeatureIcon><i className="fas fa-bolt"></i></FeatureIcon>
            <FeatureTitle>Interactive Elements</FeatureTitle>
            <FeatureDescription>Interact with glowing project gems to view project details and information.</FeatureDescription>
          </FeatureBox>
          
          <FeatureBox>
            <FeatureIcon><i className="fas fa-magic"></i></FeatureIcon>
            <FeatureTitle>Visual Effects</FeatureTitle>
            <FeatureDescription>Enjoy parallax scrolling, particle effects, and smooth animations throughout.</FeatureDescription>
          </FeatureBox>
        </GameInstructionsPanel>
        
        <GameCanvasContainer ref={gameContainerRef} id="game-container" />
      </GameLayout>
    </GameContainer>
  );
};

export default GameWorld;
