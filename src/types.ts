export interface Scene {
  sceneNumber: number;
  duration: number;
  visualDescription: string;
  cameraMovement: string;
  lightingStyle: string;
  soundEffect: string;
  typographyText: string;
  targetPlatformPrompt: string;
}

export interface ColorPalette {
  colors: string[];
  accent: string;
}

export interface AnalysisResponse {
  productName: string;
  extractedReversePrompt: string;
  detectedCameraMotion: string;
  optimizedPrompt: string;
  suggestedCameraPreset: string;
  suggestedLightingPreset: string;
  suggestedAudioPreset: string;
  colorPalette: ColorPalette;
  dominantEmotion: string;
  scenes: Scene[];
  isFallback?: boolean;
  apiKeyError?: boolean;
}

export interface ProductTemplate {
  name: string;
  icon: string;
  description: string;
  camera: string;
  lighting: string;
  audio: string;
  platform: string;
}
