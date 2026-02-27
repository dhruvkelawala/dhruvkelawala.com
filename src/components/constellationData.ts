export interface Project {
  name: string
  desc: string
  x: number
  y: number
  z: number
  brightness: 'bright' | 'medium' | 'dim'
  color: string
}

export const PROJECTS: Project[] = [
  { name: 'forayy', desc: 'urban missions app', x: -1.8, y: 0.8, z: 0, brightness: 'bright', color: '#00ff88' },
  { name: 'openclaw agents', desc: 'AI agent orchestration', x: 1.2, y: 0.5, z: 0.5, brightness: 'bright', color: '#00ff88' },
  { name: 'argent-x-multichain', desc: 'EVM + Starknet wallet', x: -0.2, y: -0.6, z: -0.3, brightness: 'medium', color: '#00cc6a' },
  { name: 'mission-control', desc: 'multi-agent dashboard', x: 2.1, y: -0.8, z: 0.2, brightness: 'medium', color: '#00cc6a' },
  { name: 'starknet-cli', desc: 'StarkNet developer tool', x: -2.3, y: -1.0, z: -0.5, brightness: 'dim', color: '#006633' },
  { name: 'polyclaw', desc: 'polygon AI tool', x: 0.6, y: 1.4, z: -0.8, brightness: 'dim', color: '#006633' },
  { name: 'sumoplay', desc: 'cat cam project', x: -1.0, y: -1.8, z: 0.3, brightness: 'dim', color: '#006633' },
]

export const CONNECTIONS: [number, number][] = [
  [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [0, 6],
]

export const BRIGHTNESS_CONFIG = {
  bright: { size: 0.12, opacity: 1.0, glowSize: 0.3 },
  medium: { size: 0.07, opacity: 0.55, glowSize: 0.18 },
  dim: { size: 0.045, opacity: 0.22, glowSize: 0.1 },
}
