export interface Project {
  name: string
  desc: string
  x: number
  y: number
  z: number
  brightness: 'bright' | 'medium' | 'dim'
  color: string
}

// Taurus constellation - The Bull
export const PROJECTS: Project[] = [
  // Hyades cluster (V-shape forming the bull's face) - Core projects
  { name: 'forayy', desc: '???', x: -1.5, y: 0.5, z: 0, brightness: 'bright', color: '#ff6b6b' }, // Aldebaran - the red eye
  { name: 'argent-x', desc: 'Starknet wallet (core contributor)', x: -2.2, y: 1.2, z: 0.2, brightness: 'bright', color: '#00ff88' }, // Left horn
  { name: 'hl-trader', desc: 'Hyperliquid Go CLI for perp trading', x: -0.8, y: 1.0, z: -0.1, brightness: 'medium', color: '#00cc6a' }, // Right horn
  { name: 'sumoplay', desc: 'cat cam project', x: -2.5, y: 0.3, z: 0.1, brightness: 'dim', color: '#006633' },
  { name: 'x-ai', desc: 'AI Agent for Argent wallet', x: -0.5, y: 0.2, z: 0, brightness: 'dim', color: '#006633' },
  
  // Pleiades cluster (Seven Sisters) - shoulder
  { name: 'openclaw-agents', desc: 'AI agent orchestration', x: 1.0, y: 1.5, z: 0.3, brightness: 'bright', color: '#00ff88' },
  { name: 'gousto-skill', desc: '9,000+ recipe AI skill', x: 1.5, y: 1.8, z: 0.2, brightness: 'medium', color: '#00cc6a' },
  
  // Body stars - Starknet ecosystem
  { name: 'starknet.js', desc: 'Starknet JavaScript library', x: 2.2, y: 0.8, z: -0.2, brightness: 'medium', color: '#00cc6a' },
  { name: 'hw-app-starknet', desc: 'Ledger Nano Starknet app', x: 2.8, y: 0.2, z: -0.3, brightness: 'dim', color: '#006633' },
  { name: 'argent-ledger', desc: 'Ledger signing demo dapp', x: 2.5, y: -0.6, z: -0.1, brightness: 'dim', color: '#006633' },
  
  // Hind legs - Other notable projects
  { name: 'jediswap-sdk', desc: 'Uniswap V2 SDK for Starknet', x: -1.8, y: -1.0, z: 0.2, brightness: 'dim', color: '#006633' },
  { name: 'airlines-refund', desc: 'Airlines refund automation', x: 1.5, y: -1.2, z: 0.1, brightness: 'dim', color: '#006633' },
]

export const CONNECTIONS: [number, number][] = [
  // Hyades V-shape (the bull's face)
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 4],
  // Head to Pleiades
  [2, 5],
  // Pleiades cluster
  [5, 6], [5, 0],
  // Body
  [5, 7], [7, 8], [7, 9],
  // Legs
  [1, 10], [4, 11],
]

export const BRIGHTNESS_CONFIG = {
  bright: { size: 0.15, opacity: 1.0, glowSize: 0.4 },
  medium: { size: 0.08, opacity: 0.6, glowSize: 0.2 },
  dim: { size: 0.05, opacity: 0.3, glowSize: 0.12 },
}
