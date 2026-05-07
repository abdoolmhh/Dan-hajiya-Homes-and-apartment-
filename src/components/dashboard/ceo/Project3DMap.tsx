'use client';

import React, { useRef, useEffect } from 'react';
import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Color3,
  StandardMaterial
} from '@babylonjs/core';
import { plotsMockData } from '@/lib/mock-data'; // Use mock data for plot info

// Define colors based on blue/white theme (approximations using Color3)
const colors = {
  available: new Color3(0.1, 0.5, 0.9), // Bright Blue (matches primary)
  sold: new Color3(0.9, 0.3, 0.3),     // Red (keep for contrast)
  reserved: new Color3(0.3, 0.7, 1.0), // Lighter Blue (matches chart-2 or chart-4)
  ground: new Color3(0.95, 0.95, 0.95), // Very Light Gray/Off-white
};

export default function Project3DMap() {
  const reactCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const { current: canvas } = reactCanvas;

    if (!canvas) return;

    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);
    scene.clearColor = new Color3(1, 1, 1).toColor4(); // Set scene background to white

    // Camera
    const camera = new ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 3, 30, Vector3.Zero(), scene);
    camera.attachControl(canvas, true);
    camera.wheelPrecision = 50; // Adjust zoom speed
    camera.lowerRadiusLimit = 5; // Prevent zooming too close
    camera.upperRadiusLimit = 100; // Prevent zooming too far

    // Light
    const light = new HemisphericLight("light", new Vector3(0.5, 1, 0.5), scene); // Adjust light direction
    light.intensity = 1.0; // Increase intensity for light theme

    // Ground
    const ground = MeshBuilder.CreateGround("ground", { width: 20, height: 20 }, scene);
    const groundMaterial = new StandardMaterial("groundMat", scene);
    groundMaterial.diffuseColor = colors.ground;
    ground.material = groundMaterial;

    // Create mock plots (simple boxes for prototype)
    plotsMockData.forEach((plot, index) => {
      const plotMesh = MeshBuilder.CreateBox(`plot_${plot.id}`, { size: 1, height: 0.2 }, scene);

      // Position plots (simple grid layout - adjust as needed)
      const plotsPerRow = 5;
      const spacing = 1.5;
      const x = (index % plotsPerRow - Math.floor(plotsPerRow / 2)) * spacing;
      const z = (Math.floor(index / plotsPerRow) - Math.floor(plotsMockData.length / plotsPerRow / 2)) * spacing;
      plotMesh.position = new Vector3(x, 0.1, z); // Slightly above ground

      // Apply material based on status
      const plotMaterial = new StandardMaterial(`plotMat_${plot.id}`, scene);
      plotMaterial.diffuseColor = colors[plot.status];
      // Optional: Add slight emission or specular color for better visibility
      // plotMaterial.emissiveColor = colors[plot.status].scale(0.1);
      plotMesh.material = plotMaterial;

      // Add metadata (for potential interaction later)
      plotMesh.metadata = { type: "plot", data: plot };
    });

    // Render loop
    engine.runRenderLoop(() => {
      scene.render();
    });

    // Resize handling
    const handleResize = () => {
      engine.resize();
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      engine.dispose();
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
      <canvas ref={reactCanvas} className="w-full h-full outline-none border border-border rounded-md" /> // Added border and rounding
  );
}
